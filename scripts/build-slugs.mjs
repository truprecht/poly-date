import { readFileSync, writeFileSync } from 'node:fs'

const { projects } = JSON.parse(readFileSync('src/data/projects.json', 'utf8'))
writeFileSync('dist/slugs.json', JSON.stringify(projects.map(p => p.slug)))
