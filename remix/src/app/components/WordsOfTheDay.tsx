import configuration from "@dictionary/application/configuration";
import { map, range } from "@raviqqe/loscore";
import { Suspense } from "react";
import { Section } from "./Section.js";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "./server/WordDefinitionPreview.js";
import systemStyles from "~/app/system.module.scss";
import { wordsOfTheDayLister } from "~/main/edge/words-of-the-day-lister.js";

const limit = 10;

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
          ...map(range(limit), (index) => (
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
          .slice(0, limit)
          .map((word) => (
            <Item key={word} word={word} />
          ))}
      </Suspense>
    </WordDefinitionPreviewList>
  </Section>
);
