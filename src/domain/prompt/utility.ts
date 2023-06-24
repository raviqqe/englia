const startPattern = /"""[a-zA-Z0-9]*\s/;
const endPattern = /"""\s*$/;

export const parseOutput = async function* (
  deltas: AsyncIterable<string>
): AsyncIterable<string> {
  let current = "";

  for await (const delta of deltas) {
    current += delta;

    if (!current.includes('"')) {
      yield current;
      current = "";
      continue;
    }

    current = current.replace(startPattern, "");
  }

  return current.replace(endPattern, "");
};
