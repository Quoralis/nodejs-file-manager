export function completer(line) {
  const completions = ['.exit','up','ls','cat','add','mkdir','rn','cp','mv','rm'];
  const hits = completions.filter((c) => c.startsWith(line));
  return [hits.length ? hits : completions, line];
}