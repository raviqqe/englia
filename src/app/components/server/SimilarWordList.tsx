import { Card } from "../Card.js";
import { WordPillLink } from "../WordPillLink.js";
import { WordPillList } from "../WordPillList.js";
import { similarWordLister } from "@/main/edge/similar-word-lister.js";

interface Props {
  className?: string;
  word: string;
}

export const SimilarWordList = async ({
  className,
  word,
}: Props): Promise<JSX.Element | null> => {
  const words = await similarWordLister.list(word);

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
