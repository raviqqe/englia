import { WordPillLink } from "./WordPillLink.jsx";
import { serverApiClient } from "@/main/edge.js";
import { WordPillSet } from "./WordPillSet.jsx";

const limit = 10;

interface Props {
  prefetch?: boolean;
}

export const WordsOfTheDay = async ({
  prefetch,
}: Props): Promise<JSX.Element> => (
  <WordPillSet>
    {(await serverApiClient.listWordsOfTheDay())
      .reverse()
      .slice(0, limit)
      .map((word) => (
        <WordPillLink key={word} prefetch={prefetch} word={word} />
      ))}
  </WordPillSet>
);
