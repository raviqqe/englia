import {
  sequence,
  many1,
  map,
  not,
  type Parser,
  parseString,
  token,
  separatedOrEndedBy,
  choice,
  prefix,
  many,
} from "@raviqqe/parsdown";
import { normalizeText } from "./normalization";

export const parseList = (text: string): string[] =>
  parseString(separatedOrEndedBy(line(), newline()), text);

const line = (): Parser<string, string> =>
  map(
    prefix(sequence(many(blank()), dash()), many1(not(newline()))),
    (characters) => normalizeText(characters.join(""))
  );

const dash = (): Parser<string, unknown> =>
  sequence(character("-"), character(" "));

const blank = (): Parser<string, unknown> => choice(space(), newline());

const newline = () => character("\n");

const space = (): Parser<string, unknown> =>
  choice(character(" "), character("\t"));

const character = (expected: string): Parser<string, string> =>
  token((character: string) => character === expected);
