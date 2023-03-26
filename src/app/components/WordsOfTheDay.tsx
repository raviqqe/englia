import { LinkWordPill } from "./LinkWordPill";
import { WordPillSet } from "./WordPillSet";
import { wordsOfTheDayFinder } from "@/main/server";

const limit = 10;

interface Props {
  className?: string;
}

export const WordsOfTheDay = async ({
  className,
}: Props): Promise<JSX.Element> => {
  return (
    <WordPillSet className={className}>
      {(await wordsOfTheDayFinder.find())
        .reverse()
        .slice(0, limit)
        .map((word) => (
          <LinkWordPill key={word} word={word} />
        ))}
    </WordPillSet>
  );
};
