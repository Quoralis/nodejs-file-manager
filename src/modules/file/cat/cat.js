import { Worker } from 'node:worker_threads';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export async function cat(fileName) {
  if (!fileName) {
    console.log('No file name provided');
    return;
  }

  const filePath = path.resolve(process.cwd(), fileName);
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const workerPath = path.join(__dirname, 'catWorker.js');

  return new Promise((resolve, reject) => {
    const worker = new Worker(workerPath, { workerData: { filePath } });

    worker.on('message', (data) => {
      console.log(data);  // ✅ вывод содержимого файла
      resolve(data);
    });

    worker.on('error', (err) => {
      console.error('Worker error:', err);
      reject(err);
    });

    worker.on('exit', (code) => {
      if (code !== 0)
        reject(new Error(`Worker stopped with exit code ${code}`));
    });
  });
}
