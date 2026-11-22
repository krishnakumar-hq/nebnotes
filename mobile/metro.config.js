// metro.config.js — NEB Notes Nepal Mobile
// Enables Metro to resolve the shared/ curriculum package located outside mobile/.
// IMPORTANT: Only watch shared/ directly — do NOT add the workspace root to
// nodeModulesPaths, as that causes Metro to pick up incompatible @babel/runtime
// from the root node_modules instead of mobile/node_modules.

const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const sharedDir = path.resolve(projectRoot, '..', 'shared');

const config = getDefaultConfig(projectRoot);

// Watch only the shared/ directory, not the entire workspace root.
config.watchFolders = [sharedDir];

// Resolver: keep mobile/node_modules as the sole source of packages.
// This prevents Metro from picking up root-level node_modules with
// incompatible versions (e.g. @babel/runtime helpers).
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
];

module.exports = config;
