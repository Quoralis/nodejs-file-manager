export function handleCommand(rl, command, username) {
  const line = command.trim();
  if (!line) {
    console.log('Invalid input');
    return;
  }

  switch (line) {
    case 'up': {
      // TODO: go upper from current directory (not above root)
      break;
    }

    case 'cd': {
      // TODO: change working directory to args[0] (relative or absolute)
      break;
    }

    case 'ls': {
      // TODO: print list of folders/files in current dir:
      break;
    }
    case 'cat': {
      // TODO: Readable stream -> print file content
      break;
    }

    case 'add': {
      // TODO: create empty file in CWD
      break;
    }

    case 'mkdir': {
      // TODO: create directory in CWD
      break;
    }

    case 'rn': {
      // Syntax: rn path_to_file new_filename
      // TODO: rename file (keep content)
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
