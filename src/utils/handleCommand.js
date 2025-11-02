import { up } from '../modules/nv/up.js';
import { cd } from '../modules/nv/cd.js';
import { parseCommand } from './parseCommand.js';
import { ls } from '../modules/nv/ls.js';
import { cat } from '../modules/file/cat/cat.js';
import { add } from '../modules/file/add.js';
import { mkdir } from 'node:fs/promises';
import { rn } from '../modules/file/rn.js';
import { cp } from '../modules/file/cp.js';
import { mv } from '../modules/file/mv.js';
import { rm } from '../modules/file/rm.js';
import { handleOs } from '../modules/os/os.js';
import { hash } from '../modules/hash/hash.js';
import { compress } from '../modules/broti/compress.js';
import { decompress } from '../modules/broti/decompress.js';

export async function handleCommand(rl, command, username) {
  const objCom = parseCommand(command);
  if (!objCom.command) {
    console.log('Invalid input');
    return;
  }

  switch (objCom.command) {
    case 'up': {
      up();
      break;
    }

    case 'cd': {
      await cd(objCom.args[0]);
      break;
    }

    case 'ls': {
      await ls();
      break;
    }
    case 'cat': {
      await cat(objCom.args[0]);
      break;
    }

    case 'add': {
      await add(objCom.args[0]);
      break;
    }

    case 'mkdir': {
      await mkdir(objCom.args[0]);
      break;
    }

    case 'rn': {
      await rn(objCom.args[0], objCom.args[1]);
      break;
    }

    case 'cp': {
      await cp(objCom.args[0], objCom.args[1]);
      break;
    }

    case 'mv': {
      await mv(objCom.args[0], objCom.args[1]);
      break;
    }
    case 'rm': {
      await rm(objCom.args[0]);
      break;
    }
    case 'os': {
      await handleOs(objCom.args[0]);
      break;
    }
    case 'hash': {
      await hash(objCom.args[0]);
      break;
    }
    case 'compress': {
      await compress(objCom.args[0], objCom.args[1]);
      break;
    }

    case 'decompress': {
      await decompress(objCom.args[0], objCom.args[1]);
      break;
    }

    case '.exit': {
      console.log(`Thank you for using File Manager, ${username}, goodbye!`);
      rl.close();
      process.exit(0);
    }
    default: {
      console.log('Invalid input');
    }
  }
}
