"use client";

import { useWordList } from "../hooks/word-list";
import { Button } from "@/app/components";

export const RetryButton = (): JSX.Element => {
  const { next } = useWordList();

  return (
    <Button onClick={() => next?.()} theme="secondary">
      Retry
    </Button>
  );
};
