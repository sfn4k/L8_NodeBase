const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, data) {
  fs.writeFileSync(filePath, data, 'utf8');
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function updateFileSync(filePath, newData) {
  fs.writeFileSync(filePath, newData, 'utf8');
}

function clearFileSync(filePath) {
  fs.writeFileSync(filePath, '', 'utf8');
}

function cleanFileSync(filePath) {
  let content = readFileSync(filePath);
  content = content.replace(/\d/g, '').toLowerCase();
  writeFileSync(filePath, content);
}

function copyFileSync(source, dest) {
  const content = readFileSync(source);
  writeFileSync(dest, content);
}

function createDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function deleteDirSync(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
}

async function writeFileAsync(filePath, data) {
  await fs.promises.writeFile(filePath, data, 'utf8');
}

async function readFileAsync(filePath) {
  return await fs.promises.readFile(filePath, 'utf8');
}

async function updateFileAsync(filePath, newData) {
  await writeFileAsync(filePath, newData);
}

async function clearFileAsync(filePath) {
  await writeFileAsync(filePath, '');
}

async function cleanFileAsync(filePath) {
  const content = await readFileAsync(filePath);
  const cleaned = content.replace(/\d/g, '').toLowerCase();
  await writeFileAsync(filePath, cleaned);
}

async function copyFileAsync(source, dest) {
  const content = await readFileAsync(source);
  await writeFileAsync(dest, content);
}

async function createDirAsync(dirPath) {
  await fs.promises.mkdir(dirPath, { recursive: true });
}

async function deleteDirAsync(dirPath) {
  if (fs.existsSync(dirPath)) {
    await fs.promises.rm(dirPath, { recursive: true, force: true });
  }
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createDirSync,
  deleteDirSync,
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanFileAsync,
  copyFileAsync,
  createDirAsync,
  deleteDirAsync
};
