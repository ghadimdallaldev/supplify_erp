// Reports the gzip size of every asset dist/index.html loads before first paint
// (entry script, modulepreloads, stylesheets). Run after `vite build`.
//   node scripts/eager-bundle-size.mjs [--json out.json]
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')
const html = readFileSync(path.join(distDir, 'index.html'), 'utf8')

const refs = new Set()
for (const [, src] of html.matchAll(/<script[^>]+src="([^"]+)"/g)) refs.add(src)
for (const [, href] of html.matchAll(/<link[^>]+rel="(?:modulepreload|stylesheet)"[^>]+href="([^"]+)"/g)) {
  if (href.startsWith('/assets/')) refs.add(href)
}

const rows = [...refs].map((ref) => {
  const buf = readFileSync(path.join(distDir, ref))
  return { file: ref.replace('/assets/', ''), raw: buf.length, gzip: gzipSync(buf, { level: 9 }).length }
})

const kb = (n) => (n / 1024).toFixed(1)
const sum = (kind) => rows.filter((r) => r.file.endsWith(kind)).reduce((t, r) => t + r.gzip, 0)

for (const r of rows.sort((a, b) => b.gzip - a.gzip)) {
  console.log(`${r.file.padEnd(40)} ${kb(r.raw).padStart(8)} KB raw ${kb(r.gzip).padStart(7)} KB gzip`)
}
const totals = { js: sum('.js'), css: sum('.css') }
console.log(`\nEager JS:  ${kb(totals.js)} KB gzip`)
console.log(`Eager CSS: ${kb(totals.css)} KB gzip`)

const jsonFlag = process.argv.indexOf('--json')
if (jsonFlag !== -1) {
  writeFileSync(process.argv[jsonFlag + 1], JSON.stringify({ rows, totals }, null, 2))
}
