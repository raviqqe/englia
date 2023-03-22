"use client";

import { useWordList } from "./hooks/word-list";
import { emptyName } from "@/app/utilities";

export const ListName = (): JSX.Element => {
  const { list } = useWordList();

  return <>{list?.name ?? emptyName}</>;
};
