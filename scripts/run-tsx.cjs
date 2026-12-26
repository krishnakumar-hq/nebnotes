const path = require('node:path');
const Module = require('node:module');

const [entry] = process.argv.slice(2);
if (!entry) {
  console.error('Usage: node scripts/run-tsx.cjs <typescript-file> [args...]');
  process.exit(2);
}

const repoRoot = path.resolve(__dirname, '..');
process.env.NODE_PATH = [
  path.join(repoRoot, 'web', 'node_modules'),
  process.env.NODE_PATH,
].filter(Boolean).join(path.delimiter);
Module._initPaths();

// Register TypeScript first, then teach Node's CJS loader to skip CSS imports.
// The browser build still bundles KaTeX styles; only Node-only checks ignore them.
require('tsx/cjs/api').register();
require.extensions['.css'] = (module) => {
  module.exports = {};
};

require(path.resolve(repoRoot, entry));
