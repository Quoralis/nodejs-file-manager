import path from 'node:path';
import { stat, access, rename as fsRename } from 'node:fs/promises';
import { constants } from 'node:fs';

export async function rn(pathToFile, newFilename) {
  try {
    if (!pathToFile || !newFilename) throw new Error();

    const oldPath = path.resolve(process.cwd(), pathToFile);

    const st = await stat(oldPath);
    if (!st.isFile()) throw new Error();
    if (newFilename.includes(path.sep) || newFilename.trim() === '') throw new Error();
    const newPath = path.join(path.dirname(oldPath), newFilename);
    try {
      await access(newPath, constants.F_OK);
      throw new Error();
    } catch {
    }
    await fsRename(oldPath, newPath);
  } catch {
    console.log('FS operation failed');
  }
}
