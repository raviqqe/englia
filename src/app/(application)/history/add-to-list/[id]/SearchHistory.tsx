"use client";

import { useCallback } from "react";
import { WordPill } from "./WordPill.jsx";
import { SearchHistory as GenericSearchHistory } from "@/app/components/client/SearchHistory.jsx";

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
