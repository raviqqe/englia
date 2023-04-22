"use client";

import { memo } from "react";
import { useAsyncRetry } from "react-use";
import { AddIcon, WordPillButton } from "@/app/components";
import { wordListRepository } from "@/main/client";

interface Props {
  word: string;
  listId: string;
}

export const WordPill = memo(({ word, listId }: Props): JSX.Element => {
  const { value: added, retry } = useAsyncRetry(() =>
    wordListRepository.containsWord(listId, word)
  );

  return (
    <WordPillButton
      disabled={added ?? true}
      icon={<AddIcon />}
      onClick={async () => {
        await wordListRepository.createWord(listId, word);
        retry();
      }}
      word={word}
    />
  );
});
WordPill.displayName = "WordPill";
