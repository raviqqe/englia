import { map } from "@raviqqe/hidash/promise.js";
import { parseLines } from "../text";

export const parseJsonLines = (
  iterable: AsyncIterable<string>
): AsyncIterable<unknown> => {
  return map(parseLines(iterable), (line) => {
    return JSON.parse(line);
  });
};

export const stringifyJsonLines = (
  jsons: AsyncIterable<unknown>
): AsyncIterable<string> => map(jsons, (json) => JSON.stringify(json) + "\n");
