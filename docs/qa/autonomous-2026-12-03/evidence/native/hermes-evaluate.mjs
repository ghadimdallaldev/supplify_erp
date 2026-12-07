// QA-only evaluator for the running local Expo Go Hermes runtime.
// Never print bearer tokens or write a fixture token into this file.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const repositoryRoot = fileURLToPath(new URL('../../../../../', import.meta.url));
const pnpmRoot = path.join(repositoryRoot, 'node_modules', '.pnpm');
const wsPackage = (await fs.readdir(pnpmRoot)).find(name => /^ws@8\./.test(name));
if (!wsPackage) throw new Error('This QA helper requires the installed ws 8 dependency');
const {default: WebSocket} = await import(pathToFileURL(path.join(pnpmRoot, wsPackage, 'node_modules', 'ws', 'wrapper.mjs')));

const [expressionFile] = process.argv.slice(2);
if (!expressionFile) throw new Error('Usage: node hermes-evaluate.mjs <expression-file>');
const expression = await fs.readFile(expressionFile, 'utf8');
const targets = await fetch('http://127.0.0.1:8088/json/list').then(r => r.json());
const target = targets.find(t => t.appId === 'host.exp.exponent');
if (!target) throw new Error('Expo Go Hermes target is not connected');
const socket = new WebSocket(target.webSocketDebuggerUrl, {origin: 'http://127.0.0.1:8088'});
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, {once: true});
  socket.addEventListener('error', reject, {once: true});
});
let id = 0;
const pending = new Map();
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const requestId = ++id;
  const timer = setTimeout(() => {
    pending.delete(requestId);
    reject(new Error(`${method} timed out`));
  }, 15000);
  pending.set(requestId, message => {
    clearTimeout(timer);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  });
  socket.send(JSON.stringify({id: requestId, method, params}));
});
try {
  await send('Runtime.enable');
  await send('Debugger.enable');
  const result = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  console.log(JSON.stringify(result.result, null, 2));
} finally {
  socket.close();
}
