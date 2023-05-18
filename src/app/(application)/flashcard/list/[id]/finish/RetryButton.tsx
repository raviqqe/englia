"use client";

import { useWordList } from "../hooks/word-list.js";
import { Button } from "@/app/components.js";

export const RetryButton = (): JSX.Element => {
  const { next } = useWordList();

  return (
    <Button onClick={() => next?.()} theme="secondary">
      Retry
    </Button>
  );
};
