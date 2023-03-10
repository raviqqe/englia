import { choice, many, Parser, parseString, token } from "@raviqqe/parsdown";

export const tokenize = (text: string): string[] =>
  parseString(many(textToken()), text);

const textToken = (): Parser<string, string> => choice(word(), punctuation());

const word = (): Parser<string, string> => many(token());

const punctuation = (): Parser<string, string> => foo;
