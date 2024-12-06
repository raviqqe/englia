import { type JSX } from "react";
import { Section } from "./Section.js";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "./client/WordDefinitionPreview.js";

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
