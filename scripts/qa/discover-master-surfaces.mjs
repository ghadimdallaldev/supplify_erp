/** Source-only inventory. Does not load app modules, credentials, or runtime services. */
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import ts from 'typescript'

const root = path.resolve(import.meta.dirname, '../..')
const output = path.resolve(root, process.argv[2] || 'docs/qa/autonomous-2026-12-03')
const rel = file => path.relative(root, file).replaceAll('\\', '/')
const read = file => fs.readFileSync(file, 'utf8')
const commit = repo => execFileSync('git', ['-c', `safe.directory=${repo.replaceAll('\\', '/')}`, 'rev-parse', 'HEAD'], { cwd: repo, encoding: 'utf8' }).trim()
function files(dir, match = /\.(?:js|jsx|ts|tsx)$/) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (['node_modules', '.git', 'dist', 'build', 'evidence', '__pycache__'].includes(entry.name)) return []
    const target = path.join(dir, entry.name)
    return entry.isDirectory() ? files(target, match) : match.test(target) ? [target] : []
  }).sort()
}
const source = file => ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true,
  file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.JS)
const line = (sf, node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1
const str = node => node && ts.isStringLiteralLike(node) ? node.text : undefined
const strings = node => str(node) !== undefined ? [str(node)] : node && ts.isArrayLiteralExpression(node)
  ? node.elements.flatMap(strings) : []
const name = node => node?.name && (node.name.text || node.name.getText())
const prop = (node, key) => node.properties?.find(p => name(p) === key)?.initializer
const productionFile = file => !/\.(?:test|spec)\.[^.]+$/.test(file) && !file.endsWith('.d.ts')

// React Router object tree, including relative child paths and inherited guards.
const appFile = path.join(root, 'apps/web/src/App.tsx')
const webSf = source(appFile)
const webRoutes = []
function routes(array, parent = '', guards = []) {
  if (!array || !ts.isArrayLiteralExpression(array)) return
  for (const object of array.elements) {
    if (!ts.isObjectLiteralExpression(object)) continue
    const literal = str(prop(object, 'path'))
    const index = prop(object, 'index')?.kind === ts.SyntaxKind.TrueKeyword
    const element = prop(object, 'element')?.getText(webSf) || ''
    const ownGuards = [...element.matchAll(/<(AuthGuard|RequirePermission|ConsumerRoleGuard|StaffPortalGuard)\b/g)].map(m => m[1])
    const effectiveGuards = [...new Set([...guards, ...ownGuards])]
    const fullPath = literal?.startsWith('/') ? literal : literal ? `${parent.replace(/\/$/, '')}/${literal}` : parent || '/'
    if (literal !== undefined || index) webRoutes.push({
      id: `WEB-${webRoutes.length + 1}`, path: fullPath, literal_path: literal ?? null, index: Boolean(index),
      source: rel(appFile), line: line(webSf, object), guards: effectiveGuards,
      permission_literals: [...element.matchAll(/(?:permission|anyOf|allOf)\s*=\s*(?:["']([^"']+)["']|\{([^}]+)\})/g)].map(m => m[1] || m[2]),
      components: [...new Set([...element.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)].map(m => m[1]))],
      verification: 'SOURCE DISCOVERY ONLY',
    })
    routes(prop(object, 'children'), fullPath, effectiveGuards)
  }
}
function findWeb(node) {
  if (ts.isCallExpression(node) && node.expression.getText(webSf) === 'createBrowserRouter') routes(node.arguments[0])
  ts.forEachChild(node, findWeb)
}
findWeb(webSf)

// Express route definitions and literal router mounting graph.
const apiFiles = files(path.join(root, 'apps/api/src')).filter(productionFile)
const modules = new Map()
const rawEndpoints = []
const resolveFile = (file, specifier) => {
  if (!specifier.startsWith('.')) return null
  const base = path.resolve(path.dirname(file), specifier)
  return [base, `${base}.js`, `${base}.ts`, path.join(base, 'index.js')].find(p => fs.existsSync(p) && fs.statSync(p).isFile()) || null
}
for (const file of apiFiles) {
  const sf = source(file)
  const module = { imports: new Map(), exports: new Map(), uses: [], endpoints: [], file }
  modules.set(file, module)
  for (const statement of sf.statements) {
    if (ts.isImportDeclaration(statement) && statement.importClause) {
      const importedFile = resolveFile(file, statement.moduleSpecifier.text)
      if (statement.importClause.name) module.imports.set(statement.importClause.name.text, { file: importedFile, symbol: 'default' })
      const bindings = statement.importClause.namedBindings
      if (bindings && ts.isNamedImports(bindings)) for (const binding of bindings.elements) {
        module.imports.set(binding.name.text, { file: importedFile, symbol: binding.propertyName?.text || binding.name.text })
      }
    }
    if (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)) {
      const exportedFile = statement.moduleSpecifier ? resolveFile(file, statement.moduleSpecifier.text) : file
      for (const binding of statement.exportClause.elements) module.exports.set(binding.name.text,
        { file: exportedFile, symbol: binding.propertyName?.text || binding.name.text })
    }
    if (ts.isExportAssignment(statement)) module.exports.set('default', { file, symbol: statement.expression.getText(sf) })
    if (ts.isVariableStatement(statement) && statement.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) {
      for (const decl of statement.declarationList.declarations) module.exports.set(decl.name.getText(sf), { file, symbol: decl.name.getText(sf) })
    }
  }
  function visit(node) {
    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
      const receiver = node.expression.expression.getText(sf)
      const method = node.expression.name.text.toLowerCase()
      if (/router|routes|^app$/i.test(receiver)) {
        if (['get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'all'].includes(method)) {
          for (const localPath of strings(node.arguments[0])) {
            const record = { id: `API-${rawEndpoints.length + 1}`, method: method.toUpperCase(), local_path: localPath,
              receiver, source: rel(file), line: line(sf, node), file,
              handler_references: node.arguments.slice(1).filter(n => !ts.isFunctionExpression(n) && !ts.isArrowFunction(n)).map(n => n.getText(sf).slice(0, 240)),
              resolved_paths: [], verification: 'SOURCE DISCOVERY ONLY' }
            module.endpoints.push(record); rawEndpoints.push(record)
          }
        }
        if (method === 'use') {
          const prefixes = strings(node.arguments[0])
          const offset = prefixes.length ? 1 : 0
          for (const arg of node.arguments.slice(offset)) if (ts.isIdentifier(arg)) module.uses.push({ receiver,
            target: arg.text, prefixes: prefixes.length ? prefixes : [''], line: line(sf, node) })
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
}
function resolveSymbol(file, symbol, seen = new Set()) {
  const key = `${file}#${symbol}`
  if (seen.has(key) || !file || !modules.has(file)) return null
  seen.add(key)
  const mod = modules.get(file)
  if (mod.endpoints.some(e => e.receiver === symbol) || mod.uses.some(e => e.receiver === symbol)) return { file, symbol }
  const next = mod.imports.get(symbol) || mod.exports.get(symbol)
  return next ? resolveSymbol(next.file, next.symbol, seen) : null
}
const mounted = new Set()
const mounts = []
function walkRouter(file, symbol, prefix, ancestry = []) {
  const resolved = resolveSymbol(file, symbol)
  if (!resolved) return
  const state = `${resolved.file}#${resolved.symbol}#${prefix}`
  if (mounted.has(state) || ancestry.includes(`${resolved.file}#${resolved.symbol}`)) return
  mounted.add(state)
  const mod = modules.get(resolved.file)
  for (const endpoint of mod.endpoints.filter(e => e.receiver === resolved.symbol)) {
    endpoint.resolved_paths.push(`${prefix.replace(/\/$/, '')}/${endpoint.local_path.replace(/^\//, '')}`.replace(/\/$/, '') || '/')
  }
  for (const use of mod.uses.filter(u => u.receiver === resolved.symbol)) {
    const child = resolveSymbol(resolved.file, use.target)
    if (!child) continue
    for (const suffix of use.prefixes) {
      const nextPrefix = `${prefix.replace(/\/$/, '')}/${suffix.replace(/^\//, '')}`.replace(/\/$/, '')
      mounts.push({ prefix: nextPrefix || '/', source: rel(resolved.file), line: use.line, target: rel(child.file), symbol: child.symbol })
      walkRouter(child.file, child.symbol, nextPrefix, [...ancestry, `${resolved.file}#${resolved.symbol}`])
    }
  }
}
walkRouter(path.join(root, 'apps/api/src/app.js'), 'app', '')
for (const endpoint of rawEndpoints) { endpoint.resolved_paths = [...new Set(endpoint.resolved_paths)]; delete endpoint.file }

// Native screen registrations are inventory entries, not proof of native rendering.
const native = {}
const surfaces = []
for (const [platform, sibling] of [['Android', 'supplify-mobile'], ['iOS', 'supplify-mobile-ios']]) {
  const repo = path.resolve(root, '..', sibling)
  const screenFiles = files(path.join(repo, 'src')).filter(f => /Screen\.tsx$/.test(f) && productionFile(f))
  const registrations = []
  const nativeFiles = files(path.join(repo, 'src')).filter(productionFile)
  for (const file of nativeFiles.filter(f => /[\\/]navigation[\\/]/.test(f))) {
    const sf = source(file)
    function visit(node) {
      if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && /\.Screen$/.test(node.tagName.getText(sf))) {
        const attr = key => node.attributes.properties.find(a => a.name?.text === key)?.initializer
        registrations.push({ id: `${platform.toUpperCase()}-NAV-${registrations.length + 1}`, navigator: path.basename(file),
          name: str(attr('name')) || attr('name')?.getText(sf) || 'DYNAMIC', component: attr('component')?.getText(sf) || 'INLINE/RENDER PROP',
          source: rel(file), line: line(sf, node), verification: 'SOURCE DISCOVERY ONLY' })
      }
      ts.forEachChild(node, visit)
    }
    visit(sf)
  }
  native[platform] = { repo: rel(repo), commit: commit(repo),
    screen_files: screenFiles.map(file => ({ source: rel(file), name: path.basename(file, '.tsx') })), registrations }
  for (const file of nativeFiles) collectSurfaces(file, platform)
}
function collectSurfaces(file, platform) {
  const sf = source(file)
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const tag = node.tagName.getText(sf)
      const category = /(?:Dialog|Drawer|Modal|Sheet)$/.test(tag) ? 'overlay' : tag === 'form' ? 'form' : null
      if (category) surfaces.push({ id: `SURFACE-${surfaces.length + 1}`, platform, category, component: tag,
        source: rel(file), line: line(sf, node), verification: 'SOURCE DISCOVERY ONLY' })
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
}
for (const file of files(path.join(root, 'apps/web/src')).filter(productionFile)) collectSurfaces(file, 'Web')

const migrationFiles = files(path.join(root, 'apps/api/db/migrations'), /\.sql$/)
const tables = []
const relationships = []
for (const file of migrationFiles) {
  const text = read(file)
  for (const match of text.matchAll(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([\w."]+)/gi)) tables.push({ table: match[1], migration: rel(file), line: text.slice(0, match.index).split('\n').length })
  for (const match of text.matchAll(/REFERENCES\s+([\w."]+)\s*\(([^)]+)\)/gi)) relationships.push({ referenced_table: match[1], columns: match[2], migration: rel(file), line: text.slice(0, match.index).split('\n').length })
}
const featureText = read(path.join(root, 'apps/api/src/lib/feature-keys.js'))
const features = []
for (const match of featureText.matchAll(/export const (\w+) = \[([\s\S]*?)\n\]/g)) {
  if (match[1] === 'ALL_FEATURE_KEYS' || match[1] === 'DEFAULT_ON_FEATURE_KEYS') continue
  for (const value of match[2].matchAll(/'([a-z_]+)'/g)) features.push({ key: value[1], group: match[1] })
}
const permissionText = read(path.join(root, 'apps/api/src/lib/permission-keys.js'))
const permissions = [...permissionText.matchAll(/^\s+(\w+):\s*'([^']+)'/gm)].map(m => ({ symbol: m[1], key: m[2] }))
const rolesJson = execFileSync('node', ['--input-type=module', '-e',
  "import {RESTAURANT_SYSTEM_ROLES,SUPPLIER_SYSTEM_ROLES} from './apps/api/src/lib/role-matrix.js';console.log(JSON.stringify({RESTAURANT:RESTAURANT_SYSTEM_ROLES,SUPPLIER:SUPPLIER_SYSTEM_ROLES}));"], { cwd: root, encoding: 'utf8' })
const tests = [...files(path.join(root, 'apps/api')), ...files(path.join(root, 'apps/web')), ...files(path.join(root, 'tests'))]
  .filter(f => /\.(?:test|spec)\.[^.]+$/.test(f)).map(rel)
const transitionFile = path.join(root, 'apps/api/src/lib/order-status-transitions.js')
const transitions = []
for (const block of read(transitionFile).matchAll(/const (RESTAURANT|SUPPLIER)_TRANSITIONS = \{([\s\S]*?)\n\}/g)) {
  for (const entry of block[2].matchAll(/(\w+):\s*\[([^\]]+)\]/g)) for (const target of entry[2].matchAll(/'(\w+)'/g)) {
    transitions.push({ role: block[1], from: entry[1], to: target[1], source: rel(transitionFile) })
  }
}
const jobs = apiFiles.filter(f => /[\\/]jobs[\\/].*\.job\.js$/.test(f)).map(rel)
const integrations = apiFiles.filter(f => /keycloak|stripe|whatsapp|resend|push|socket|storage|webhook|redis/i.test(path.basename(f))).map(rel)
const docs = ['features', 'architecture', 'operations', 'admin'].flatMap(d => files(path.join(root, 'docs', d), /\.md$/)).map(rel)
const result = {
  generated_at: new Date().toISOString(), snapshot_date: '2026-12-03', commit: commit(root),
  methodology: 'TypeScript AST inventories literal React Router objects, Express HTTP calls/router mounts and native Screen registrations; SQL regex records schema history, not final live schema.',
  limits: ['Conditional feature/role branches require runtime exploration.', 'Regex mounts, computed router names, callback-generated routes and external Keycloak pages require manual reconciliation.',
    'Unresolved API paths are explicitly retained as local definitions.', 'Overlay inventory counts invocation sites; opening every state still requires interactive QA.',
    'Migration CREATE/REFERENCES inventory is historical and does not assert live schema state.', 'Screen filenames and navigation registrations do not establish reachability or operating-system support.'],
  web_routes: webRoutes, api_endpoints: rawEndpoints, router_mounts: mounts, native, ui_surfaces: surfaces,
  feature_keys: features, permissions, roles: JSON.parse(rolesJson), schema: { migrations: migrationFiles.map(rel), table_declarations: tables, references: relationships },
  order_transitions: transitions, jobs, integration_sources: integrations, existing_tests: [...new Set(tests)], requirement_docs: docs,
}
result.counts = { web_routes: webRoutes.length, api_endpoint_definitions: rawEndpoints.length,
  api_resolved_definitions: rawEndpoints.filter(e => e.resolved_paths.length).length,
  api_mounted_method_paths: new Set(rawEndpoints.flatMap(e => e.resolved_paths.map(p => `${e.method} ${p}`))).size,
  api_unresolved_definitions: rawEndpoints.filter(e => !e.resolved_paths.length).length,
  android_screen_files: native.Android.screen_files.length, android_navigation_registrations: native.Android.registrations.length,
  ios_screen_files: native.iOS.screen_files.length, ios_navigation_registrations: native.iOS.registrations.length,
  ui_surface_invocations: surfaces.length, unique_feature_keys: new Set(features.map(f => f.key)).size,
  permission_keys: permissions.length, role_definitions: Object.values(result.roles).flat().length,
  migration_files: migrationFiles.length, historical_table_declarations: tables.length, historical_foreign_key_references: relationships.length,
  job_sources: jobs.length, existing_test_files: result.existing_tests.length, requirement_documents: docs.length }
fs.mkdirSync(output, { recursive: true })
fs.writeFileSync(path.join(output, 'DISCOVERY.json'), JSON.stringify(result, null, 2) + '\n')
console.log(JSON.stringify({ counts: result.counts, discovery_sha256: crypto.createHash('sha256').update(JSON.stringify(result)).digest('hex'), output: rel(output) }, null, 2))
