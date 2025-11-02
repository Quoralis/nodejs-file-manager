import { upperFirst } from '../utils/upperFirst.js';

export function signalHandlerCli(username) {
  process.on('SIGINT', () => {
    console.log(`\nThank you for using File Manager, ${upperFirst(username)}, goodbye!`);
    process.exit(0);
  });
};

