#!/bin/sh
set -eu
tmp=$(mktemp -d)
mkdir "$tmp/data"

cp -R dist-php "$tmp/web"
php -d opcache.enable_cli=0 -S 127.0.0.1:18080 -t "$tmp/web" php/router.php >"$tmp/log" 2>&1 &
pid=$!
trap 'kill "$pid" || true' EXIT
sleep 1
kill -0 "$pid"
node --input-type=module <<'JS'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const all = JSON.parse(readFileSync('dist-php/api/slugs.json'))
const [a, b] = all
const n = all.length
const base = 'http://127.0.0.1:18080/api/'
const get = async () => (await fetch(base + 'vorschlaege')).json()
const post = async body => (await fetch(base + 'antworten', {method: 'POST', body})).status
const uniform = await get()
assert.equal(Object.keys(uniform).length, n)
for (const slug of all) assert.ok(Math.abs(uniform[slug] - 1/n) < 1e-12)
assert.equal(await post('{'), 400)
assert.equal(await post('x'.repeat(10241)), 413)
for (const slugs of [[a, b], [a]]) assert.equal(await post(JSON.stringify({slugs})), 204)
const scores = await get()
// Invertiert: a=2 → e⁻², b=1 → e⁻¹, die übrigen n−2 (count 0) → 1
const denom = (n - 2) + Math.exp(-1) + Math.exp(-2)
assert.ok(Math.abs(scores[a] - Math.exp(-2)/denom) < 1e-12)
assert.ok(Math.abs(scores[b] - Math.exp(-1)/denom) < 1e-12)
assert.ok(Math.abs(Object.values(scores).reduce((x, y) => x + y, 0) - 1) < 1e-12)
console.log('PHP API OK')
JS
test -s "$tmp/data/poly-date.sqlite"
rm -rf "$tmp"
