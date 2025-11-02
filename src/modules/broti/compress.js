import { createReadStream, createWriteStream } from 'node:fs';
import { stat, access } from 'node:fs/promises';
import { constants as fsConstants } from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createBrotliCompress } from 'node:zlib';

export async function compress(srcPath, dstDirPath) {
  if (!srcPath || !dstDirPath) {
    console.log('Invalid input');
    return;
  }

  try {
    const absoluteSrc = path.resolve(process.cwd(), srcPath);
    const absoluteDstDir = path.resolve(process.cwd(), dstDirPath);

    const srcStat = await stat(absoluteSrc);
    if (!srcStat.isFile()) throw new Error('SRC_NOT_FILE');

    const dstStat = await stat(absoluteDstDir);
    if (!dstStat.isDirectory()) throw new Error('DST_NOT_DIR');

    const outPath = path.join(absoluteDstDir, `${path.basename(absoluteSrc)}.br`);

    try {
      await access(outPath, fsConstants.F_OK);
      throw new Error('OUT_EXISTS');
    } catch {
    }

    await pipeline(
      createReadStream(absoluteSrc),
      createBrotliCompress(),
      createWriteStream(outPath)
    );
  } catch {
    console.log('Operation failed');
  }
}
