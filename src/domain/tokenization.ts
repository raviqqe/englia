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
import { isAlphabetic } from "unicode-properties";

interface IToken {
  value: string;
  isWord: boolean;
}

export const tokenize = (text: string): IToken[] =>
  parseString(many(textToken()), text);

const textToken = (): Parser<string, IToken> => choice(word(), punctuation());

const word = (): Parser<string, IToken> =>
  map(many1(letter()), (characters) => ({
    isWord: true,
    value: characters.join(""),
  }));

const punctuation = (): Parser<string, IToken> =>
  map(many1(not(letter())), (characters) => ({
    isWord: false,
    value: characters.join(""),
  }));

const letter = (): Parser<string, string> =>
  token((character: string) => isAlphabetic(character.charCodeAt(0)));
