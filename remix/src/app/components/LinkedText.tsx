import { highlightWords } from "@dictionary/domain";
import { WordLink } from "./WordLink.js";

interface Props {
  children: string;
  words?: string[];
}

export const LinkedText = ({ children, words = [] }: Props): JSX.Element => (
  <>
    {highlightWords(children, words).map(
      ({ highlighted, isWord, value }, index) =>
        isWord ? (
          <WordLink highlighted={highlighted} key={index}>
            {value}
          </WordLink>
        ) : (
          value
        ),
    )}
  </>
);
