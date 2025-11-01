import * as os from 'node:os';

export function handleOs(arg) {
  switch (arg) {
    case '--EOL': {
      console.log(JSON.stringify((os.EOL)));
      break;
    }
    case '--cpus': {
      const cpus = os.cpus();
      const list = cpus.map(({ model, speed })  => ({
        model,
        GHz: +(speed / 1000).toFixed(2),
      }));
      console.table(list);
      console.log(`Total CPUs - ${os.cpus().length}`);
      break;
    }
    case '--homedir': {
      console.log((os.homedir()));
      break;
    }
    case '--username':{
      console.log(os.userInfo().username);
      break;
    }
    case '--architecture': {
      console.log(os.arch());
      break;
    }
    default: {
      console.log('Invalid input');
    }
  }
}