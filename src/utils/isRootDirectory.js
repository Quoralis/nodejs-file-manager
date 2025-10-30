import path from 'node:path';

export function isRootDirectory(dirPath){
   const isRootDirectory = path.parse(process.cwd()).root
  return isRootDirectory === dirPath;
}