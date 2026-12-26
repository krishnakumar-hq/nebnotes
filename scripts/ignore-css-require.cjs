'use strict';

// Node-based source/contract tests do not render CSS. Ignore stylesheet imports
// while leaving the real Next.js compiler responsible for bundling them.
const Module = require('node:module');
const originalLoad = Module._load;

Module._load = function loadWithoutStylesheet(request, parent, isMain) {
  const requestPath = typeof request === 'string' ? request.split('?')[0].toLowerCase() : '';
  if (requestPath.endsWith('.css')) {
    return {};
  }
  return originalLoad.call(this, request, parent, isMain);
};
