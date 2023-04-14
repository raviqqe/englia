import { isEqual } from "lodash-unified";
import { WordLink } from "./WordLink";
import { tokenize } from "@/domain";

interface Props {
  words?: string[];
  children: string;
}

export const LinkedText = ({
  words: phrases = [],
  children,
}: Props): JSX.Element => {
  const phraseWords = phrases.map((word) => word.toLowerCase().split(" "));
  const textWords = tokenize(children);
  const elements: (string | JSX.Element)[] = [];

  while (textWords.length) {
    while (textWords[0]?.isWord === false) {
      const word = textWords.shift();

      if (word) {
        elements.push(word.value);
      }
    }

    for (const words of phraseWords) {
      if (
        isEqual(
          words,
          textWords
            .slice(0, words.length)
            .map(({ value }) => value.toLowerCase())
        )
      ) {
        elements.push(
          <WordLink highlighted key={elements.length}>
            {textWords
              .splice(0, words.length)
              .map(({ value }) => value)
              .join(" ")}
          </WordLink>
        );
        continue;
      }
    }

    const word = textWords.shift();

    if (word) {
      elements.push(<WordLink key={elements.length}>{word.value}</WordLink>);
    }
  }

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{elements}</>;
};
