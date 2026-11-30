const esbuild = require('esbuild');
const path = require('path');
const fs = require('fs');
const os = require('os');
const Module = require('module');
const NOTES = "code-notes/test/load.cjs.md";

function makeLocalStorageShim() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };
}

let cached = null;

function loadScorecardModule() {
  if (cached) return cached;

  if (typeof global.localStorage === 'undefined') {
    global.localStorage = makeLocalStorageShim();
  }

  const result = esbuild.buildSync({
    entryPoints: [path.join(__dirname, '..', 'ArcheryScorecard.jsx')],
    bundle: false,
    format: 'cjs',
    jsx: 'automatic',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });

  const code = result.outputFiles[0].text;
  const tmpFile = path.join(os.tmpdir(), `archery-scorecard-test-${process.pid}.cjs`);
  fs.writeFileSync(tmpFile, code);

  const mod = new Module(tmpFile, module);
  mod.filename = tmpFile;
  mod.paths = Module._nodeModulePaths(path.join(__dirname, '..'));
  mod._compile(code, tmpFile);

  fs.rmSync(tmpFile, { force: true });
  cached = mod.exports;
  return cached;
}

module.exports = { loadScorecardModule };
