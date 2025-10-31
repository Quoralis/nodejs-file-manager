export function parseCommand(input) {
  const parts = String(input ?? '').trim().split(/\s+/);
  const command = parts.shift() ?? '';
  const args = parts.join(' ');
  return { command, args };
}
