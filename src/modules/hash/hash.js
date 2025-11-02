import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { stdout } from 'node:process';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

export async function hash(pathToFile) {
  if (!pathToFile) {
    console.log('Invalid input');
    return;
  }

  try {
    const absolutePath = path.resolve(process.cwd(), pathToFile);
    const st = await stat(absolutePath);
    if (!st.isFile()) throw new Error('Not a file');

    const hasher = createHash('sha256').setEncoding('hex');

    await pipeline(
      createReadStream(absolutePath),
      hasher,
      stdout
    );
  } catch {
    console.log('Operation failed');
  }
}
