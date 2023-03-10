import {
  choice,
  many,
  map,
  not,
  Parser,
  parseString,
  token,
} from "@raviqqe/parsdown";
import { isAlphabetic } from "unicode-properties";

export const tokenize = (text: string): string[] =>
  parseString(many(textToken()), text);

const textToken = (): Parser<string, string> => choice(word(), punctuation());

const word = (): Parser<string, string> =>
  map(many(letter()), (characters) => characters.join(""));

const punctuation = (): Parser<string, string> =>
  map(many(not(letter())), (characters) => characters.join(""));

const letter = (): Parser<string, string> =>
  token((character: string) => isAlphabetic(character.charCodeAt(0)));
