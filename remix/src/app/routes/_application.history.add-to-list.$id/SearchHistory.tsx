import { type JSX, useCallback } from "react";
import { SearchHistory as GenericSearchHistory } from "~/app/components/client/SearchHistory.js";
import { WordPill } from "./WordPill.js";

interface Props {
  id: string;
}

export const SearchHistory = ({ id }: Props): JSX.Element => {
  const renderWord = useCallback(
    (word: string) => <WordPill listId={id} word={word} />,
    [id],
  );

  return <GenericSearchHistory renderWord={renderWord} />;
};
