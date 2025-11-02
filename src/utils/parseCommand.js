export function parseCommand(input) {
  const str = String(input ?? '').trim();
  if (!str) return { command: '', args: [] };
  const [command = '', ...args] = str.split(/\s+/);
  return { command, args };
}
