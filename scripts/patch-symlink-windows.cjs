/**
 * Windows symlink polyfill for Vercel CLI and Next-on-Pages
 * Falls back to NTFS directory junctions for directories, and hardlinks/copies for files.
 */
const fs = require('fs');
const path = require('path');

if (process.platform === 'win32') {
  const origSymlink = fs.symlink;
  const origSymlinkSync = fs.symlinkSync;
  const origPromisesSymlink = fs.promises.symlink;

  function resolveTarget(target, linkPath) {
    if (path.isAbsolute(target)) return target;
    return path.resolve(path.dirname(linkPath), target);
  }

  function handleSymlinkSync(target, linkPath, type) {
    const absTarget = resolveTarget(target, linkPath);
    try {
      origSymlinkSync(target, linkPath, type);
    } catch (err) {
      if (err.code === 'EPERM' || err.code === 'EEXIST') {
        try {
          const stat = fs.statSync(absTarget);
          if (stat.isDirectory()) {
            origSymlinkSync(absTarget, linkPath, 'junction');
            return;
          } else {
            try {
              fs.linkSync(absTarget, linkPath);
              return;
            } catch (e) {
              fs.copyFileSync(absTarget, linkPath);
              return;
            }
          }
        } catch (innerErr) {
          throw err;
        }
      }
      throw err;
    }
  }

  fs.symlinkSync = handleSymlinkSync;

  fs.symlink = function (target, linkPath, type, callback) {
    if (typeof type === 'function') {
      callback = type;
      type = null;
    }
    try {
      handleSymlinkSync(target, linkPath, type);
      if (callback) callback(null);
    } catch (err) {
      if (callback) callback(err);
      else throw err;
    }
  };

  fs.promises.symlink = async function (target, linkPath, type) {
    return handleSymlinkSync(target, linkPath, type);
  };

  const child_process = require('child_process');
  const origSpawn = child_process.spawn;
  const origSpawnSync = child_process.spawnSync;

  child_process.spawn = function (cmd, args, options) {
    if (cmd === 'npx') cmd = 'npx.cmd';
    if (cmd === 'npm') cmd = 'npm.cmd';
    return origSpawn.call(this, cmd, args, options);
  };

  child_process.spawnSync = function (cmd, args, options) {
    if (cmd === 'npx') cmd = 'npx.cmd';
    if (cmd === 'npm') cmd = 'npm.cmd';
    return origSpawnSync.call(this, cmd, args, options);
  };
}
