import { Card } from "../Card.jsx";
import { WordPillLink } from "../WordPillLink.jsx";
import { WordPillList } from "../WordPillList.jsx";
import { serverApiClient } from "@/main/edge.js";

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
      <WordPillList>
        {words.map((word) => (
          <WordPillLink key={word} word={word} />
        ))}
      </WordPillList>
    </Card>
  ) : null;
};
