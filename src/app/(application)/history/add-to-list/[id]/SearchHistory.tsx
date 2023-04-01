"use client";

import { SearchHistory as SearchHistoryComponent } from "@/app/components/client";
import { useCallback } from "react";
import { WordPill } from "./WordPill";

interface Props {
  id: string;
}

export const SearchHistory = ({ id }: Props): JSX.Element => {
  const renderWord = useCallback(
    (word: string) => <WordPill listId={id} word={word} />,
    [id]
  );

  return <SearchHistoryComponent renderWord={renderWord} />;
};
