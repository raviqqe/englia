"use client";

import { useCallback } from "react";
import { WordPill } from "./WordPill";
import { SearchHistory as GenericSearchHistory } from "@/app/components/client";

interface Props {
  id: string;
}

export const SearchHistory = ({ id }: Props): JSX.Element => {
  const renderWord = useCallback(
    (word: string) => <WordPill listId={id} word={word} />,
    [id]
  );

  return <GenericSearchHistory renderWord={renderWord} />;
};
