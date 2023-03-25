"use client";

import { useWordList } from "../../hooks/word-list";
import { Button } from "@/app/components";

export const NextButton = (): JSX.Element => {
  const { next } = useWordList();

  return (
    <Button onClick={() => next?.()} theme="secondary">
      Next
    </Button>
  );
};
