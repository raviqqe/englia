import { WordPillLink } from "./WordPillLink.jsx";
import { WordPillSet } from "./WordPillSet.jsx";
import { serverApiClient } from "@/main/edge.js";

const limit = 10;

export const WordsOfTheDay = async (): Promise<JSX.Element> => (
  <WordPillSet>
    {(await serverApiClient.listWordsOfTheDay())
      .reverse()
      .slice(0, limit)
      .map((word) => (
        <WordPillLink key={word} word={word} />
      ))}
  </WordPillSet>
);
