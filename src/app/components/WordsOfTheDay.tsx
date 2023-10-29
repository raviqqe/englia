import { wordsOfTheDayLister } from "@/main/edge/words-of-the-day-lister.js";
import { Section } from "./Section.jsx";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./server/WordDefinitionPreview.jsx";

const limit = 10;

interface Props {
  prefetch?: boolean;
}

export const WordsOfTheDay = async ({
  prefetch,
}: Props): Promise<JSX.Element> => (
  <Section title="Words of the day">
    <WordDefinitionPreviewList>
      {(await wordsOfTheDayLister.list())
        .reverse()
        .slice(0, limit)
        .map((word) => (
          <li key={word}>
            <WordDefinitionPreview
              antonymLinkDisabled
              prefetch={prefetch}
              synonymLinkDisabled
              word={word}
            />
          </li>
        ))}
    </WordDefinitionPreviewList>
  </Section>
);
