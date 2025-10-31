import { parentPort, workerData } from 'node:worker_threads';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';

try {
  const fileStat = await stat(workerData.filePath);
  if (!fileStat.isFile()) {
    parentPort.postMessage('Operation failed (not a file)');
    process.exit(1);
  }

  let result = '';
  const rs = createReadStream(workerData.filePath, { encoding: 'utf-8' });

  rs.on('data', (chunk) => {
    result += chunk;
  });

  rs.on('end', () => {
    parentPort.postMessage(result);
  });

  rs.on('error', (err) => {
    parentPort.postMessage(`Operation failed: ${err.message}`);
  });

} catch (err) {
  parentPort.postMessage(`Operation failed: ${err.message}`);
}
