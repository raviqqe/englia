import configuration from "@dictionary/application/configuration";
import { map, range } from "@raviqqe/loscore";
import { Suspense } from "react";
import { Section } from "./Section.jsx";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./server/WordDefinitionPreview.jsx";
import systemStyles from "@/app/system.module.css";
import { wordsOfTheDayLister } from "@/main/edge/words-of-the-day-lister.js";

const Item = ({
  className,
  key,
  word,
}: {
  className?: string;
  key?: number | string;
  word: string;
}): JSX.Element => (
  <li key={key}>
    <WordDefinitionPreview
      antonymLinkDisabled
      className={className}
      synonymLinkDisabled
      word={word}
    />
  </li>
);

export const WordsOfTheDay = async (): Promise<JSX.Element> => (
  <Section title="Words of the day">
    <WordDefinitionPreviewList>
      <Suspense
        fallback={[
          ...map(range(configuration.wordsOfTheDay.limit), (index) => (
            <Item
              className={systemStyles.loading}
              key={index}
              word={configuration.loaderWord}
            />
          )),
        ]}
      >
        {(await wordsOfTheDayLister.list())
          .reverse()
          .slice(0, configuration.wordsOfTheDay.limit)
          .map((word) => (
            <Item key={word} word={word} />
          ))}
      </Suspense>
    </WordDefinitionPreviewList>
  </Section>
);
