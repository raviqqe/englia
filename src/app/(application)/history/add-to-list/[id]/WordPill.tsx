import { useAsync } from "react-use";
import { AddIcon, WordPill as WordPillButton } from "@/app/components";
import { wordListRepository } from "@/main/client";

interface Props {
  word: string;
  listId: string;
}

export const WordPill = ({ word, listId }: Props): JSX.Element => {
  const { value: added } = useAsync(() =>
    wordListRepository.containsWord(listId, word)
  );

  return (
    <WordPillButton
      disabled={added ?? true}
      icon={<AddIcon />}
      onClick={() => wordListRepository.createWord(listId, word)}
      word={word}
    />
  );
};
