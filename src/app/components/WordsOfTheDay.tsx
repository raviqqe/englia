import { got } from "got";
import { LinkWordPill } from "./LinkWordPill";
import { WordPillSet } from "./WordPillSet";
import { parseWordsOfTheDay } from "@/infrastructure/wiktionary/parse/word-of-the-day";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";
const limit = 10;

interface IProps {
  className?: string;
}

export const WordsOfTheDay = async ({
  className,
}: IProps): Promise<JSX.Element> => {
  const words = parseWordsOfTheDay((await got.get(url)).body)
    .slice(0, limit)
    .reverse();

  return (
    <WordPillSet className={className}>
      {words.map((word) => (
        <LinkWordPill key={word} word={word} />
      ))}
    </WordPillSet>
  );
};
