import path from 'node:path';
import { stat, unlink } from 'node:fs/promises';

export async function rm(pathToFile) {
  try {
    if (!pathToFile) throw new Error();

    const absolutePath = path.resolve(process.cwd(), pathToFile);

    const st = await stat(absolutePath);
    if (!st.isFile()) throw new Error();

    await unlink(absolutePath);
  } catch (err) {
    console.log(err.message, 'Operation failed');
  }
}
