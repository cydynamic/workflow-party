const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const windowsEntries = {
  npm: ['npm', 'bin', 'npm-cli.js'],
  ks: ['kaleidosphere', 'cli', 'ks.js']
};

function runHostCommand(command, args, options, platform = process.platform) {
  if (platform !== 'win32') return spawnSync(command, args, options);

  const env = options.env || process.env;
  const searchPath = Object.entries(env).find(([key]) => key.toLowerCase() === 'path')?.[1] || '';
  const root = searchPath.split(path.delimiter).map((part) => part.trim().replace(/^"|"$/g, '')).find((part) => (
    part && fs.existsSync(path.join(part, `${command}.cmd`))
  ));
  const entry = root && path.join(root, 'node_modules', ...windowsEntries[command]);
  if (!entry || !fs.statSync(entry, { throwIfNoEntry: false })?.isFile()) {
    return { error: new Error(`cannot find the npm-installed ${command} entry on PATH`) };
  }
  // Node runs the package entry directly so paths and arguments are never interpreted by cmd.exe.
  return spawnSync(process.execPath, [entry, ...args], options);
}

module.exports = { runHostCommand };
