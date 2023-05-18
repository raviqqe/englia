import { map } from "@raviqqe/hidash/promise.js";
import { last } from "lodash-unified";
import { normalizeText } from "../text";

export const parseJsonLines = async function* (
  iterable: AsyncIterable<string>
): AsyncIterable<unknown> {
  let line = "";

  for await (const delta of iterable) {
    const [former = "", ...rest] = delta.split("\n");

    if (typeof last(rest) === "string") {
      yield JSON.parse(line + former);

      for (const line of rest.slice(0, -1)) {
        yield JSON.parse(line);
      }

      line = last(rest) ?? "";
    } else {
      line += former;
    }
  }

  line = normalizeText(line);

  if (line) {
    yield JSON.parse(line);
  }
};

export const stringifyJsonLines = (
  jsons: AsyncIterable<unknown>
): AsyncIterable<string> => map(jsons, (json) => JSON.stringify(json) + "\n");
