import type { JSX } from "react";
import { Button } from "~/app/components/Button.js";
import { useWordList } from "../_application.flashcard.list.$id/hooks/word-list.js";

export const RetryButton = (): JSX.Element => {
  const { next } = useWordList();

  return (
    <Button onClick={() => next?.()} theme="secondary">
      Retry
    </Button>
  );
};
