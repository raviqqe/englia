import { Card } from "../Card.js";
import { WordPillLink } from "../WordPillLink.js";
import { WordPillList } from "../WordPillList.js";

interface Props {
  className?: string;
  words: string[];
}

export const SimilarWordList = ({
  className,
  words,
}: Props): JSX.Element | null => {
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
