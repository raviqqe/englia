import { isAlphabetic } from "@raviqqe/hidash/dist/string";
import {
  choice,
  many,
  many1,
  map,
  not,
  type Parser,
  parseString,
  token,
} from "@raviqqe/parsdown";

export interface Token {
  value: string;
  isWord: boolean;
}

export const tokenize = (text: string): Token[] =>
  parseString(many(textToken()), text);

const textToken = (): Parser<string, Token> => choice(word(), punctuation());

const word = (): Parser<string, Token> =>
  map(many1(letter()), (characters) => ({
    isWord: true,
    value: characters.join(""),
  }));

const punctuation = (): Parser<string, Token> =>
  map(many1(not(letter())), (characters) => ({
    isWord: false,
    value: characters.join(""),
  }));

const letter = (): Parser<string, string> =>
  token((character: string) => isAlphabetic(character));
