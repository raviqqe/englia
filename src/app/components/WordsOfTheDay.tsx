import { WordPillLink } from "./WordPillLink.jsx";
import { WordPillList } from "./WordPillList.jsx";
import { serverApiClient } from "@/main/edge.js";

const limit = 10;

interface Props {
  className?: string;
  prefetch?: boolean;
}

export const WordsOfTheDay = async ({
  className,
  prefetch,
}: Props): Promise<JSX.Element> => (
  <WordPillList className={className}>
    {(await serverApiClient.listWordsOfTheDay())
      .reverse()
      .slice(0, limit)
      .map((word) => (
        <WordPillLink key={word} prefetch={prefetch} word={word} />
      ))}
  </WordPillList>
);
