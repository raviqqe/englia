import { query } from "onerpc/client.js";
import { Card } from "../Card";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { type GET } from "@/app/api/similar-words/route";

interface Props {
  className?: string;
  word: string;
}

export const SimilarWordList = async ({
  className,
  word,
}: Props): Promise<JSX.Element | null> => {
  const words = await query<typeof GET>("/api/similar-words", word);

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
