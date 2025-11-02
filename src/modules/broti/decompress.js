import { createReadStream, createWriteStream } from 'node:fs';
import { stat, access } from 'node:fs/promises';
import { constants as fsConstants } from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createBrotliDecompress } from 'node:zlib';

export async function decompress(srcPath, dstDirPath) {
  if (!srcPath || !dstDirPath) {
    console.log('Invalid input');
    return;
  }

  try {
    const absoluteSrc = path.resolve(process.cwd(), srcPath);
    const absoluteDstDir = path.resolve(process.cwd(), dstDirPath);

    const srcStat = await stat(absoluteSrc);
    if (!srcStat.isFile()) throw new Error('SRC_NOT_FILE');
    if (!absoluteSrc.toLowerCase().endsWith('.br')) throw new Error('NOT_BR');

    const dstStat = await stat(absoluteDstDir);
    if (!dstStat.isDirectory()) throw new Error('DST_NOT_DIR');

    const baseBr = path.basename(absoluteSrc);
    const base = baseBr.replace(/\.br$/i, '');
    const outPath = path.join(absoluteDstDir, base);

    try {
      await access(outPath, fsConstants.F_OK);
      throw new Error('OUT_EXISTS');
    } catch {
    }

    await pipeline(
      createReadStream(absoluteSrc),
      createBrotliDecompress(),
      createWriteStream(outPath),
    );
  } catch {
    console.log('Operation failed');
  }
}
