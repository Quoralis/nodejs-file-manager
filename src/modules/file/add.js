import path from 'node:path';
import { appendFile } from 'node:fs/promises';

export async function add(fileName) {
  const filePath = path.join(process.cwd(), fileName);
  try {
    await appendFile(filePath,'',{flag:'wx'});
  }catch(err){
    console.log(`Operation failed: ${err.message}`);
  }
}