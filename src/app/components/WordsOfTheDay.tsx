import { WordPillLink } from "./WordPillLink.jsx";
import { WordPillSet } from "./WordPillSet.jsx";
import { wordsOfTheDayFinder } from "@/main/server.js";

const limit = 10;

interface Props {
  className?: string;
}

export const WordsOfTheDay = async ({
  className,
}: Props): Promise<JSX.Element> => (
  <WordPillSet className={className}>
    {(await wordsOfTheDayFinder.find())
      .reverse()
      .slice(0, limit)
      .map((word) => (
        <WordPillLink key={word} word={word} />
      ))}
  </WordPillSet>
);
