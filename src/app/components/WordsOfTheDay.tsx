import { WordPillLink } from "./WordPillLink";
import { WordPillSet } from "./WordPillSet";
import { serverApiClient } from "@/main/edge";

const limit = 10;

interface Props {
  className?: string;
  prefetch?: boolean;
}

export const WordsOfTheDay = async ({
  className,
  prefetch,
}: Props): Promise<JSX.Element> => (
  <WordPillSet className={className}>
    {(await serverApiClient.listWordsOfTheDay())
      .reverse()
      .slice(0, limit)
      .map((word) => (
        <WordPillLink key={word} prefetch={prefetch} word={word} />
      ))}
  </WordPillSet>
);
