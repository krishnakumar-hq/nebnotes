'use strict';

// Node-based source/contract tests do not render CSS. Ignore stylesheet imports
// while leaving the real Next.js compiler responsible for bundling them.
const Module = require('node:module');
const originalLoad = Module._load;

Module._load = function loadWithoutStylesheet(request, parent, isMain) {
  if (typeof request === 'string' && /\\.css(?:$|\\?)/i.test(request)) {
    return {};
  }
  return originalLoad.call(this, request, parent, isMain);
};
