import { Suspense } from "react";
import { Section } from "./Section.jsx";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./server/WordDefinitionPreview.jsx";
import { wordsOfTheDayLister } from "@/main/edge/words-of-the-day-lister.js";
import { map, range } from "@raviqqe/loscore";
import { LoadingPlaceholder } from "./LoadingPlaceholder.jsx";
import configuration from "@dictionary/application/configuration";

const limit = 10;

export const WordsOfTheDay = async (): Promise<JSX.Element> => (
  <Section title="Words of the day">
    <WordDefinitionPreviewList>
      <Suspense
        fallback={
          <>
            {[
              map(range(limit), (index) => (
                <LoadingPlaceholder key={index}>
                  <li>
                    <WordDefinitionPreview
                      antonymLinkDisabled
                      synonymLinkDisabled
                      word={configuration.loaderWord}
                    />
                  </li>
                </LoadingPlaceholder>
              )),
            ]}
          </>
        }
      >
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
