import { highlightWords } from "@dictionary/domain";
import type { JSX } from "react";
import { WordLink } from "./WordLink.js";

interface Props {
  children: string;
  linkDisabled?: boolean;
  words?: string[];
}

export const LinkedText = ({
  children,
  linkDisabled,
  words = [],
}: Props): JSX.Element => (
  <>
    {highlightWords(children, words).map(
      ({ highlighted, isWord, value }, index) =>
        highlighted || (isWord && !linkDisabled) ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: No available key
          <WordLink highlighted={highlighted} key={index}>
            {value}
          </WordLink>
        ) : (
          value
        ),
    )}
  </>
);
