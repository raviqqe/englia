import { Suspense } from "react";
import { Section } from "./Section.jsx";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./server/WordDefinitionPreview.jsx";
import { wordsOfTheDayLister } from "@/main/edge/words-of-the-day-lister.js";

const limit = 10;

export const WordsOfTheDay = async (): Promise<JSX.Element> => (
  <Section title="Words of the day">
    <WordDefinitionPreviewList>
      <Suspense fallback={<>[...range(limit)]</>}>
        {(await wordsOfTheDayLister.list())
          .reverse()
          .slice(0, limit)
          .map((word) => (
            <li key={word}>
              <WordDefinitionPreview
                antonymLinkDisabled
                synonymLinkDisabled
                word={word}
              />
            </li>
          ))}
      </Suspense>
    </WordDefinitionPreviewList>
  </Section>
);
