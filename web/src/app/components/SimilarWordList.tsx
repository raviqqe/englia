import type { JSX } from "react";
import { Card } from "./Card.js";
import { WordPillLink } from "./WordPillLink.js";
import { WordPillList } from "./WordPillList.js";

interface Props {
  className?: string;
  type?: "definition" | "synonym" | "antonym";
  words: string[];
}

export const SimilarWordList = ({
  className,
  type,
  words,
}: Props): JSX.Element | null =>
  words.length ? (
    <Card className={className} title="Similar words">
      <WordPillList>
        {words.map((word) => (
          <WordPillLink key={word} type={type} word={word} />
        ))}
      </WordPillList>
    </Card>
  ) : null;
