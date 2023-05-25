import { WordPillLink } from "./WordPillLink.jsx";
import { WordPillSet } from "./WordPillSet.jsx";
import { wordsOfTheDayLister } from "@/main/server.js";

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
    {(await wordsOfTheDayLister.list())
      .reverse()
      .slice(0, limit)
      .map((word) => (
        <WordPillLink key={word} prefetch={prefetch} word={word} />
      ))}
  </WordPillSet>
);
