import { many } from "@raviqqe/parsdown";

export const tokenize = (text: string): string[] => many(naturalToken())(text);

const naturalToken = () => choice(word(), punctuation());

const word = () => many(token());

const punctuation = () => foo;
