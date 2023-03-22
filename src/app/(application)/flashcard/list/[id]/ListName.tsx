"use client";

import { useWordList } from "./hooks/word-list";
import { emptyName } from "@/app/utilities";

export const ListName = (): JSX.Element => {
  const { list } = useWordList();

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{list?.name ?? emptyName}</>;
};
