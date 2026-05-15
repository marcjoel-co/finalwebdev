import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, '..', '..');

export const uploadRoot = path.resolve(process.env.UPLOAD_ROOT || path.join(appRoot, 'uploads'));

export function uploadPath(...segments) {
  return path.join(uploadRoot, ...segments);
}

export function publicUploadPathToFile(publicPath) {
  const normalized = String(publicPath || '').replace(/^\/+/, '');
  const relative = normalized.startsWith('uploads/')
    ? normalized.slice('uploads/'.length)
    : normalized;

  return path.resolve(uploadRoot, relative);
}
