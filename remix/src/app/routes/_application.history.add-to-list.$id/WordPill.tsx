import { useAsyncRetry } from "@raviqqe/react-hooks";
import { memo } from "react";
import { WordPillButton } from "~/app/components/WordPillButton.js";
import { AddIcon } from "~/app/components/icons/AddIcon.js";
import { wordListRepository } from "~/main/client/word-list-repository.js";
import { wordListWordCreator } from "~/main/client/word-list-word-creator.js";

interface Props {
  word: string;
  listId: string;
}

export const WordPill = memo(({ word, listId }: Props): JSX.Element => {
  const { value: added, retry } = useAsyncRetry(
    () => wordListRepository.containsWord(listId, word),
    [listId, word],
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
