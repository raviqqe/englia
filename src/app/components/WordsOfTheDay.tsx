import { Section } from "./Section.jsx";
import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";
import { WordDefinitionPreview } from "./WordDefinitionPreview.jsx";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.jsx";
import {
  wordsOfTheDayLister,
  partOfSpeechLister,
  simpleWordDefinitionFinder,
} from "@/main/server.js";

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
        .map(async (word) => (
          <li key={word}>
            <WordDefinitionPreview
              description={
                (await simpleWordDefinitionFinder.find(word)).description
              }
              partsOfSpeech={
                <PartOfSpeechList
                  partsOfSpeech={await partOfSpeechLister.list(word)}
                />
              }
              prefetch={prefetch}
              synonymLinkDisabled
              word={word}
            />
          </li>
        ))}
    </WordDefinitionPreviewList>
  </Section>
);
