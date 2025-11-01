import { stat } from 'node:fs/promises';
import path from 'node:path';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

export async function cp(srcPath, destDir) {
  try {
    if (!srcPath || !destDir) throw new Error();

    const absoluteSrc = path.resolve(process.cwd(), srcPath);
    const filename = path.basename(absoluteSrc);

    const absoluteDestDir = path.resolve(process.cwd(), destDir);

    const pathCopy = path.join(absoluteDestDir, filename);


    console.log(absoluteSrc, absoluteDestDir);

    const st = await stat(absoluteSrc);
    if (!st.isFile()) throw new Error();

    const destSt = await stat(absoluteDestDir);
    if (!destSt.isDirectory()) throw new Error();

    const rs = createReadStream(absoluteSrc);
    const ws = createWriteStream(pathCopy, { flags: 'wx' });

    await pipeline(
      rs, ws,
    );


  } catch (error) {
    console.log(error.message, 'Operation failed');

  }
}