import path from 'node:path';
import { stat } from 'node:fs/promises';

export async function cd(arg) {
  if (!arg) return;
  const nextDir = path.resolve(process.cwd(), arg);
  try {
    const stats = await stat(nextDir);
    if (!stats.isDirectory()) {
      console.log('Operation failed: not a directory');
      return;
    }
    process.chdir(nextDir);
  } catch {
    console.log('Operation failed: directory not found');
  }
}
