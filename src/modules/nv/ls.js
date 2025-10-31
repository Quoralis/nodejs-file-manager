import { readdir } from 'node:fs/promises';

export async function ls() {
  try {
    const dirs = await readdir(process.cwd(), { withFileTypes: true });

    const items = dirs
      .map(d => ({
        Name: d.name,
        Type: d.isDirectory() ? 'directory' : 'file',
      }))
      .sort((a, b) => (a.Type === b.Type ? a.Name.localeCompare(b.Name) : a.Type === 'directory' ? -1 : 1))
      .map((it, idx) => ({ index: idx + 1, ...it }));

    console.table(items);
    return items;
  } catch {
    console.log('Operation failed');
  }
}
