import { last } from "lodash-unified";
import { normalizeText } from "../text";

export const parseLines = async function* (
  iterable: AsyncIterable<string>
): AsyncIterable<string> {
  let line = "";

  for await (const delta of iterable) {
    const [former = "", ...rest] = delta.split("\n");

    if (typeof last(rest) === "string") {
      yield line + former;

      for (const line of rest.slice(0, -1)) {
        yield line;
      }

      line = last(rest) ?? "";
    } else {
      line += former;
    }
  }

  line = normalizeText(line);

  if (line) {
    yield line;
  }
};
