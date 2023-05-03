import { normalizeText } from "../text";

export const parseJsonLines = async function* (
  iterable: AsyncIterable<string>
): AsyncIterable<unknown> {
  let line = "";

  for await (const delta of iterable) {
    const [former = "", latter] = delta.split("\n");

    if (typeof latter === "string") {
      yield JSON.parse(line + former);
      line = latter;
    } else {
      line += former;
    }
  }

  line = normalizeText(line);

  if (line) {
    yield JSON.parse(line);
  }
};
