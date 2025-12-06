import path from 'path';
import fs from 'fs';

export function listArtifacts(root = path.resolve(__dirname, '..', 'artifacts')) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root).filter(Boolean);
}
