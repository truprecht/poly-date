import { cpSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'

mkdirSync('data', { recursive: true, mode: 0o700 })
cpSync('php/api', 'dist-php/api', { recursive: true })
const { projects } = JSON.parse(readFileSync('src/data/projects.json', 'utf8'))
writeFileSync('dist-php/api/slugs.json', JSON.stringify(projects.map(p => p.slug)))
writeFileSync('dist-php/api/projects.json', JSON.stringify(projects.map(p => ({ slug: p.slug, name: p.name, ort: p.ort }))))
cpSync('php/.htaccess', 'dist-php/.htaccess')
const html = readFileSync('dist-php/index.html', 'utf8')
writeFileSync('dist-php/index.php', html)
unlinkSync('dist-php/index.html')
