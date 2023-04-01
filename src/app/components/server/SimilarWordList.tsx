import { similarWordFinder } from "@/main/server";
import { WordPillSet } from "../WordPillSet";
import { WordPillLink } from "../WordPillLink";
import { Card } from "../Card";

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
          <WordPillLink word={word} />
        ))}
      </WordPillSet>
    </Card>
  ) : null;
};
