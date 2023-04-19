import { WordLink } from "./WordLink";
import { highlightWords, tokenize } from "@/domain";

interface Props {
  words?: string[];
  children: string;
}

export const LinkedText = ({ words = [], children }: Props): JSX.Element => {
  const textWords = tokenize(children);
  const elements: (string | JSX.Element)[] = [];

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
        elements.push(
          <WordLink highlighted key={elements.length}>
            {textWords
              .splice(0, length)
              .map(({ value }) => value)
              .join("")}
          </WordLink>
        );
        continue;
      }
    }

    const word = textWords.shift();

    if (word) {
      elements.push(
        word.isWord ? (
          <WordLink
            highlighted={
              !!words.find(
                (other) =>
                  word.value.toLowerCase() ===
                  other.replace(" ", "").toLowerCase()
              )
            }
            key={elements.length}
          >
            {word.value}
          </WordLink>
        ) : (
          word.value
        )
      );
    }
  }

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return (
    <>
      {highlightWords(children, words).map(
        ({ value, isWord, highlighted }, index) =>
          isWord ? (
            <WordLink highlighted={highlighted} key={index}>
              {value}
            </WordLink>
          ) : (
            value
          )
      )}
    </>
  );
};
