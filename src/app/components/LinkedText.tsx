import { WordLink } from "./WordLink";
import { tokenize } from "@/domain";

interface Props {
  words?: string[];
  children: string;
}

export const LinkedText = ({ words = [], children }: Props): JSX.Element => {
  const textWords = tokenize(children);
  const elements: (string | JSX.Element)[] = [];

  while (textWords.length) {
    while (textWords[0]?.isWord === false) {
      const word = textWords.shift();

      if (word) {
        elements.push(word.value);
      }
    }

    for (const word of words) {
      const length = 2 * word.split(" ").length - 1;
      if (
        word ===
        textWords
          .slice(0, length)
          .map(({ value }) => value.toLowerCase())
          .join("")
      ) {
        elements.push(
          <WordLink highlighted key={elements.length}>
            {textWords
              .splice(0, length)
              .map(({ value }) => value)
              .join(" ")}
          </WordLink>
        );
        continue;
      }
    }

    const word = textWords.shift();

    if (word?.isWord) {
      elements.push(<WordLink key={elements.length}>{word.value}</WordLink>);
    }
  }

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{elements}</>;
};
