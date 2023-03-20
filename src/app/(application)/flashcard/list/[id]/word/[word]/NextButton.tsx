"use client";

import { Button } from "@/app/components";
import { useWordList } from "../../hooks/word-list";

export const NextButton = (): JSX.Element => {
  const { next } = useWordList();

  return (
    <Button onClick={next} theme="secondary">
      Next
    </Button>
  );
};
