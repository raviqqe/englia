import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { Card } from "~/app/components/Card.js";
import { WordPillLink } from "~/app/components/WordPillLink.js";
import { WordPillList } from "~/app/components/WordPillList.js";

export const WordDemo = (): JSX.Element => (
  <Card title="Words to explore">
    <WordPillList>
      {configuration.about.featuredWords.map((word) => (
        <WordPillLink key={word} prefetch="intent" word={word} />
      ))}
    </WordPillList>
  </Card>
);
