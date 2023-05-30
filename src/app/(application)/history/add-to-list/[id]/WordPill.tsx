"use client";

import { memo } from "react";
import { useAsyncRetry } from "react-use";
import { AddIcon, WordPillButton } from "@/app/components.js";
import { wordListRepository, wordListWordCreator } from "@/main/client.js";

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
        await wordListWordCreator.create(listId, word);
        retry();
      }}
      word={word}
    />
  );
});
WordPill.displayName = "WordPill";
