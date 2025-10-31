import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import * as os from 'node:os';
import { upperFirst } from '../utils/upperFirst.js';
import { completer } from './completer.js';
import { handleCommand } from '../utils/handleCommand.js';
import { signalHandlerCli } from './signalHandler.js';

export async function startCli() {
  const args = process.argv.slice(2);
  const idx = args.findIndex(a => a === '--username' || a.startsWith('--username='));
  if (idx === -1) return console.log('Invalid input');

  let username = '';
  if (args[idx].includes('=')) {
    username = args[idx].split('=').slice(1).join('=').trim();
  } else {
    username = (args[idx + 1] ?? '').trim();
  }
  if (!username) return console.log('Invalid input');

  process.chdir(os.homedir());
  console.log(`Welcome to the File Manager, ${upperFirst(username)}!`);
  console.log(`You are currently in ${process.cwd()}`);

  signalHandlerCli(username);

  const rl = createInterface({ input, output, completer });

  for await (const line of rl) {
    await handleCommand(rl, line, upperFirst(username));
    console.log(`You are currently in ${process.cwd()}`);
  }
}