import { Card } from "../Card.jsx";
import { WordPillLink } from "../WordPillLink.jsx";
import { WordPillSet } from "../WordPillSet.jsx";
import { similarWordFinder } from "@/main/server.js";

interface Props {
  className?: string;
  word: string;
}

export const SimilarWordList = async ({
  className,
  word,
}: Props): Promise<JSX.Element | null> => {
  const words = await similarWordFinder.find(word);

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
