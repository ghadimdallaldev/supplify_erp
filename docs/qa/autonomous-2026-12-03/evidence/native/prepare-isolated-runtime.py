"""Build a QA-only Expo entry around an unchanged current Android source snapshot.

The synthetic session is loaded from the isolated backend fixture; it is never
printed or written into tracked evidence. This does not exercise OAuth login.
Run from the ERP repository root after preparing backend web_e2e fixtures.
"""
from pathlib import Path
import hashlib
import json
import shutil
import sys

repo = Path.cwd().resolve()
source = Path('C:/myProjects/supplify-mobile')
target = repo / 'tmp/native-qa-android'
assert target.resolve().is_relative_to(repo / 'tmp')
role = sys.argv[1] if len(sys.argv) > 1 else 'restaurant'
fixture_name = 'web-fixtures-retest.local.json' if '--retest' in sys.argv[2:] else 'web-fixtures.local.json'
fixtures = json.loads((repo / 'tmp/qa-autonomous-backend' / fixture_name).read_text(encoding='utf-8-sig'))
fixture = fixtures[role]
token = fixture.get('token') or fixture.get('accessToken') or fixture.get('access_token')
if not isinstance(token, str) or len(token.split('.')) != 3:
    raise ValueError(f'No signed access token for {role}; available field names: {list(fixture)}')
target.mkdir(parents=True, exist_ok=True)
for folder in ('src', 'assets'):
    shutil.copytree(source / folder, target / folder, dirs_exist_ok=True)
for filename in ('App.tsx', 'index.ts', 'tsconfig.json', 'metro.config.js', 'package.json', 'app.json'):
    shutil.copy2(source / filename, target / filename)
package = json.loads((target / 'package.json').read_text(encoding='utf-8'))
package['main'] = 'qa-entry.ts'
(target / 'package.json').write_text(json.dumps(package, indent=2), encoding='utf-8')
config = json.loads((target / 'app.json').read_text(encoding='utf-8'))
config['expo']['slug'] = 'supplify-local-isolated-qa'
config['expo']['name'] = 'Supplify Local QA'
config['expo'].pop('owner', None)
config['expo'].get('extra', {}).pop('eas', None)
(target / 'app.json').write_text(json.dumps(config, indent=2), encoding='utf-8')
entry = '''// Isolated QA fixture entry only. No production source changes.
import React, { useEffect, useState } from 'react';
import { LogBox } from 'react-native';
import { registerRootComponent } from 'expo';
import App from './App';
// Expo Go's LogBox overlay (for example the expected remote-push capability warning) can cover
// the app under automation. Warnings still reach the Metro log captured as evidence.
LogBox.ignoreAllLogs(true);
import { clearTokens, saveTokens } from './src/features/auth/tokenStorage';
async function startFixture() {
  await clearTokens();
  await saveTokens(TOKEN_LITERAL, 'qa-isolated-refresh-placeholder');
}
function QaFixture() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  useEffect(() => {
    let active = true;
    void startFixture().then(() => { if (active) setReady(true); })
      .catch(() => { if (active) setError(new Error('Unable to initialize isolated QA session')); });
    return () => { active = false; };
  }, []);
  if (error) throw error;
  return ready ? React.createElement(App) : null;
}
registerRootComponent(QaFixture);
'''.replace('TOKEN_LITERAL', json.dumps(token))
(target / 'qa-entry.ts').write_text(entry, encoding='utf-8')
manifest = {
    'role': role,
    'source_root': str(source),
    'runtime_root': str(target),
    'session_setup': 'Synthetic signed bearer token through existing SecureStore before mounting App; OAuth untested',
    'files': {str(p.relative_to(source)).replace('\\', '/'): hashlib.sha256(p.read_bytes()).hexdigest()
              for p in sorted((source / 'src').rglob('*')) if p.is_file()},
}
evidence = repo / 'docs/qa/autonomous-2026-12-03/evidence/native'
(evidence / 'android-runtime-source-manifest.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
print(json.dumps({'role': role, 'runtime_root': str(target), 'source_files': len(manifest['files']), 'oauth': 'NOT RUN'}))
