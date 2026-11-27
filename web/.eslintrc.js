const path = require('path');
const Module = require('module');

// Ensure hoisted eslint-config-next at the workspace root can resolve next inside web/node_modules.
const webNodeModules = path.join(__dirname, 'node_modules');
const existingNodePath = process.env.NODE_PATH
  ? process.env.NODE_PATH.split(path.delimiter).filter(Boolean)
  : [];
if (!existingNodePath.includes(webNodeModules)) {
  process.env.NODE_PATH = [webNodeModules, ...existingNodePath].join(path.delimiter);
  Module._initPaths();
}

module.exports = {
  root: true,
  extends: ['next/core-web-vitals'],
};
