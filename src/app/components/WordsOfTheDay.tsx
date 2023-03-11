import { got } from "got";
import { LinkWordPill } from "./LinkWordPill";
import { WordPillSet } from "./WordPillSet";
import { parseWordsOfTheDay } from "@/infrastructure/wiktionary/parse/word-of-the-day";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";

export const WordsOfTheDay = async (): Promise<JSX.Element> => {
  const words = parseWordsOfTheDay((await got.get(url)).body);

  return (
    <WordPillSet>
      {words.map((word) => (
        <LinkWordPill key={word} word={word} />
      ))}
    </WordPillSet>
  );
};
