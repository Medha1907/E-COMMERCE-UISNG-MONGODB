const fs = require('fs').promises;
const path = require('path');

async function ensureFile(filePath, initial = '[]') {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch (err) {
    await fs.writeFile(filePath, initial, 'utf8');
  }
}

async function readJSON(filePath) {
  await ensureFile(filePath);
  const data = await fs.readFile(filePath, 'utf8');
  try {
    return JSON.parse(data || '[]');
  } catch (err) {
    return [];
  }
}

async function writeJSON(filePath, data) {
  await ensureFile(filePath);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { ensureFile, readJSON, writeJSON };
