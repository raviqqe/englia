import { WordLink } from "./WordLink.jsx";
import { highlightWords } from "@dictionary/domain";

interface Props {
  words?: string[];
  children: string;
}

export const LinkedText = ({ words = [], children }: Props): JSX.Element => (
  <>
    {highlightWords(children, words).map(
      ({ value, isWord, highlighted }, index) =>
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
