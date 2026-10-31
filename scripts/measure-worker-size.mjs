import fs from 'fs';
import path from 'path';

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];
  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  });
  return arrayOfFiles;
}

const workerDir = path.resolve('web/.vercel/output/static/_worker.js');
const files = getAllFiles(workerDir).filter(f => !f.endsWith('nop-build-log.json'));

let totalBytes = 0;
const fileStats = files.map(f => {
  const size = fs.statSync(f).size;
  totalBytes += size;
  return {
    file: path.relative(workerDir, f).replace(/\\/g, '/'),
    bytes: size,
    kib: (size / 1024).toFixed(2),
    mib: (size / (1024 * 1024)).toFixed(2)
  };
});

fileStats.sort((a, b) => b.bytes - a.bytes);

console.log('==============================================');
console.log('TOTAL WORKER BUNDLE SIZE:');
console.log('Bytes:', totalBytes);
console.log('MiB:', (totalBytes / (1024 * 1024)).toFixed(3), 'MiB');
console.log('25 MiB Limit:', 25 * 1024 * 1024, 'bytes (25.000 MiB)');
const diff = totalBytes - (25 * 1024 * 1024);
if (diff > 0) {
  console.log(`EXCEEDED BY: ${diff} bytes (${(diff / 1024).toFixed(2)} KiB / ${(diff / (1024 * 1024)).toFixed(3)} MiB)`);
} else {
  console.log(`UNDER LIMIT BY: ${Math.abs(diff)} bytes (${(Math.abs(diff) / 1024).toFixed(2)} KiB / ${(Math.abs(diff) / (1024 * 1024)).toFixed(3)} MiB)`);
}
console.log('==============================================');
console.log('\nTop 15 Largest Files in _worker.js:');
fileStats.slice(0, 15).forEach(f => {
  console.log(`${f.mib.padStart(6)} MiB (${f.kib.padStart(8)} KiB) - ${f.file}`);
});
