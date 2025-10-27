import fs from 'fs';
import path from 'path';

export function saveToDownload(href, buffer, downloadDir = './download') {
  const dir = path.resolve(downloadDir);
  fs.mkdirSync(dir, { recursive: true });
  const filename = (href.split('/').pop() || 'file.pdf').split('?')[0];
  const filePath = path.join(dir, filename);
  fs.writeFileSync(filePath, buffer);
  return filePath;
}
