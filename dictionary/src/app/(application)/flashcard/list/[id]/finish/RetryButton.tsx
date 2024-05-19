"use client";

import { useWordList } from "../hooks/word-list.jsx";
import { Button } from "@/app/components/Button.jsx";

export const RetryButton = (): JSX.Element => {
  const { next } = useWordList();

  return (
    <Button onClick={() => next?.()} theme="secondary">
      Retry
    </Button>
  );
};
