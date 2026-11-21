import { escapeRegExp } from "es-toolkit";
import { type Token, tokenize } from "./tokenization.js";

const separator = /[ -]/;

interface HighlightToken extends Token {
  highlighted: boolean;
}

export const highlightWords = (
  text: string,
  words: string[],
): HighlightToken[] => {
  const patterns = words.map((word) => ({
    componentCount: word.split(separator).length,
    pattern: new RegExp(
      `^${escapeRegExp(word).replace(separator, "[ -]?")}$`,
      "i",
    ),
  }));

  const textWords = tokenize(text);
  const tokens = [];

  while (textWords.length) {
    for (const { componentCount, pattern } of patterns) {
      const length = 2 * componentCount - 1;

      if (
        pattern.test(
          textWords
            .slice(0, length)
            .map(({ value }) => value.toLowerCase())
            .join(""),
        )
      ) {
        tokens.push({
          highlighted: true,
          isWord: true,
          value: textWords
            .splice(0, length)
            .map(({ value }) => value)
            .join(""),
        });
      }
    }

    const word = textWords.shift();

    if (word) {
      tokens.push({
        ...word,
        highlighted:
          word.isWord &&
          !!patterns.find(({ pattern }) => pattern.test(word.value)),
      });
    }
  }

  return tokens;
};
