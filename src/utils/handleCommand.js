import { up } from '../modules/nv/up.js';
import { cd } from '../modules/nv/cd.js';
import { parseCommand } from './parseCommand.js';
import { ls } from '../modules/nv/ls.js';
import { cat } from '../modules/file/cat/cat.js';
import { add } from '../modules/file/add.js';
import { mkdir } from 'node:fs/promises';
import { rn } from '../modules/file/rn.js';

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
      await rn(objCom.args[0],objCom.args[1]);
      break;
    }

    case 'cp': {
      // Syntax: cp path_to_file path_to_new_directory
      // TODO: copy via Readable/Writable streams
      break;
    }

    case 'mv': {
      // Syntax: mv path_to_file path_to_new_directory
      // TODO: copy via streams then delete source
      break;
    }

    case 'rm': {
      // TODO: delete file
      break;
    }
    case 'hash': {
      break;
    }
    case 'compress': {
      break;
    }

    case 'decompress': {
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
