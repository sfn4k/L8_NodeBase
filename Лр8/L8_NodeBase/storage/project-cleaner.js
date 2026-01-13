const fs = require('fs');
const path = require('path');

function getAllFilesSync(rootPath = '.') {
  const results = [];
  function scan(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
      const fullPath = path.join(dir, item.name);
      if (['node_modules', '.git', 'package.json', 'package-lock.json'].includes(item.name) ||
          item.name.startsWith('.') && !item.name.startsWith('.env')) {
        continue;
      }
      if (item.isDirectory()) {
        scan(fullPath);
      } else {
        results.push(fullPath);
      }
    }
  }
  scan(rootPath);
  return results;
}

function cleanProjectSync(rootPath = '.') {
  const items = fs.readdirSync(rootPath, { withFileTypes: true });
  for (const item of items) {
    const fullPath = path.join(rootPath, item.name);
    if (['node_modules', '.git', 'package.json', 'package-lock.json'].includes(item.name) ||
        item.name.startsWith('.env')) {
      continue;
    }
    if (item.isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else if (!item.name.startsWith('.')) {
      fs.unlinkSync(fullPath);
    }
  }
}

module.exports = {
  getAllFilesSync,
  cleanProjectSync
};
