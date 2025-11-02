import { isRootDirectory } from '../../utils/isRootDirectory.js';
import path from 'node:path';

export function up() {
  const currentDir = process.cwd();
  const parentDir = path.dirname(currentDir);

  if (isRootDirectory(currentDir)) return;
  try {
    process.chdir(parentDir);

  } catch {
    console.log('Operation failed');
  }

}