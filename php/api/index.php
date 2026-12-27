<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Cache-Control: no-store');
$database = dirname(__DIR__, 2) . '/data/poly-date.sqlite';
if (is_file(__DIR__ . '/database-path.php')) {
    $database = require __DIR__ . '/database-path.php';
}
function stop(int $status): void {
    http_response_code($status);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$routes = ['/api/antworten' => 'POST', '/api/vorschlaege' => 'GET'];
if (!isset($routes[$path])) stop(404);
if ($_SERVER['REQUEST_METHOD'] !== $routes[$path]) {
    header('Allow: ' . $routes[$path]);
    stop(405);
}

try {
    if ($path === '/api/antworten') {
        $body = file_get_contents('php://input', false, null, 0, 10241);
        if (strlen($body) > 10240) stop(413);
        $slugs = json_decode($body)->slugs ?? null;
        if (!is_array($slugs) || !$slugs) stop(400);
        $slugs = array_slice(array_filter($slugs, 'is_string'), 0, 3);
        if (!$slugs) stop(400);
        $known = json_decode(file_get_contents(__DIR__ . '/slugs.json'), true, 512, JSON_THROW_ON_ERROR);
        foreach ($slugs as $slug) {
            if (!in_array($slug, $known, true)) stop(400);
        }
    }

    $db = new PDO('sqlite:' . $database);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec('PRAGMA busy_timeout = 5000');
    $db->exec('CREATE TABLE IF NOT EXISTS counts (slug TEXT PRIMARY KEY, total INTEGER NOT NULL)');
    if (isset($slugs)) {
        $increment = $db->prepare('INSERT INTO counts VALUES (?, 1)
            ON CONFLICT(slug) DO UPDATE SET total = total + 1');
        $db->beginTransaction();
        foreach ($slugs as $slug) $increment->execute([$slug]);
        $db->commit();
        stop(204);
    }

    $known = json_decode(file_get_contents(__DIR__ . '/slugs.json'), true, 512, JSON_THROW_ON_ERROR);

    // Invertierter Softmax über alle Projekte: selten → ~1, häufig → klein, aber ungleich 0.
    $counts = $db->query('SELECT slug, total FROM counts')->fetchAll(PDO::FETCH_KEY_PAIR);
    $all = array_values(array_unique([...$known, ...array_keys($counts)]));
    $scores = [];
    foreach ($all as $slug) $scores[$slug] = exp(-($counts[$slug] ?? 0));
    $sum = array_sum($scores);
    foreach ($scores as $slug => $score) $scores[$slug] = $score / $sum;
    header('Content-Type: application/json');
    echo json_encode((object) $scores, JSON_THROW_ON_ERROR);
} catch (Throwable $error) {
    error_log('Poly-Date API: ' . $error->getMessage());
    stop(500);
}
