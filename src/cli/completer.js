export function completer(line) {
  const completions = ['.exit','up'];
  const hits = completions.filter((c) => c.startsWith(line));
  return [hits.length ? hits : completions, line];
}