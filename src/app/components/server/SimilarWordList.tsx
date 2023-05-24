import { Card } from "../Card";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { serverApiClient } from "@/main/server/server-api-client";

interface Props {
  className?: string;
  word: string;
}

export const SimilarWordList = async ({
  className,
  word,
}: Props): Promise<JSX.Element | null> => {
  const words = await serverApiClient.listSimilarWords(word);

  return words.length ? (
    <Card className={className} title="Similar words">
      <WordPillSet>
        {words.map((word) => (
          <WordPillLink key={word} word={word} />
        ))}
      </WordPillSet>
    </Card>
  ) : null;
};
