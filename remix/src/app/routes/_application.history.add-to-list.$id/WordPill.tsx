import { useAsyncRetry } from "@raviqqe/react-hooks";
import { type JSX, memo } from "react";
import { AddIcon } from "~/app/components/icons/AddIcon.js";
import { WordPillButton } from "~/app/components/WordPillButton.js";
import { wordListRepository } from "~/main/client/word-list-repository.js";
import { wordListWordCreator } from "~/main/client/word-list-word-creator.js";

interface Props {
  listId: string;
  word: string;
}

export const WordPill = memo(({ listId, word }: Props): JSX.Element => {
  const { retry, value: added } = useAsyncRetry(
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
