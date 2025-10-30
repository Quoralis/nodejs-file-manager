export function completer(line) {
  const completions = ['.exit'];
  const hits = completions.filter((c) => c.startsWith(line));
  return [hits.length ? hits : completions, line];
}