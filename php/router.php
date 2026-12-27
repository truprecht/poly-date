<?php
if (str_starts_with($_SERVER['REQUEST_URI'], '/api/')) {
    require $_SERVER['DOCUMENT_ROOT'] . '/api/index.php';
    return true;
}
return false;
