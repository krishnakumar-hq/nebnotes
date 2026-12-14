const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [entry, ...args] = process.argv.slice(2);
if (!entry) {
  console.error('Usage: node scripts/run-tsx.cjs <typescript-file> [args...]');
  process.exit(2);
}

const repoRoot = path.resolve(__dirname, '..');
const cli = path.join(repoRoot, 'node_modules', 'tsx', 'dist', 'cli.mjs');
const result = spawnSync(process.execPath, [cli, path.resolve(repoRoot, entry), ...args], {
  stdio: 'inherit',
  env: { ...process.env, NODE_PATH: path.join(repoRoot, 'web', 'node_modules') },
});
process.exit(result.status ?? 1);
