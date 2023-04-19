import { Token, tokenize } from "../tokenization";

interface HighlightToken extends Token {
  highlight: boolean;
}

export const highlightWords = (
  text: string,
  words: string[]
): HighlightToken[] => {
  const textWords = tokenize(text);
  const tokens = [];

  while (textWords.length) {
    for (const word of words) {
      const length = 2 * word.split(" ").length - 1;

      if (
        new RegExp(`^${word.replace(" ", "[ -]")}$`, "i").test(
          textWords
            .slice(0, length)
            .map(({ value }) => value.toLowerCase())
            .join("")
        )
      ) {
        tokens.push({
          highlight: true,
          isWord: true,
          value: textWords
            .splice(0, length)
            .map(({ value }) => value)
            .join(""),
        });
        continue;
      }
    }

    const word = textWords.shift();

    if (word) {
      tokens.push({
        ...word,
        highlight:
          word.isWord &&
          !!words.find(
            (other) =>
              word.value.toLowerCase() === other.replace(" ", "").toLowerCase()
          ),
      });
    }
  }

  return tokens;
};
