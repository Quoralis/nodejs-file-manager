import { mkdir } from 'node:fs/promises';
import path from 'node:path';

export async function mkdirFunc(dirName) {
  if (!dirName) {
    console.log('Please provide a directory name');
    return;
  }
  try {
    await mkdir(path.join(process.cwd(), dirName));

  } catch (err) {
    if(err.code === 'EEXIST') {
      console.log('Directory already exists');
      return;
    }
    console.error(err.message);
  }
}