export function completer(line) {
  const completions = [
    '.exit',
    'up',
    'cd',
    'ls',
    'cat',
    'add',
    'mkdir',
    'rn',
    'cp',
    'mv',
    'rm',
    'os --EOL',
    'os --cpus',
    'os --homedir',
    'os --username',
    'os --architecture',
    'hash',
    'compress',
    'decompress',
  ];

  const hits = completions.filter(c => c.startsWith(line));
  return [hits.length ? hits : completions, line];
}
