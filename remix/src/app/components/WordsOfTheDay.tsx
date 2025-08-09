import type { JSX } from "react";
import { WordDefinitionPreview } from "./client/WordDefinitionPreview.js";
import { Section } from "./Section.js";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.js";

interface Props {
  words: string[];
}

export const WordsOfTheDay = ({ words }: Props): JSX.Element => (
  <Section title="Words of the day">
    <WordDefinitionPreviewList>
      {words.toReversed().map((word) => (
        <li key={word}>
          <WordDefinitionPreview
            antonymLinkDisabled
            synonymLinkDisabled
            word={word}
          />
        </li>
      ))}
    </WordDefinitionPreviewList>
  </Section>
);
