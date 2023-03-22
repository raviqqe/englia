"use client";

import { useWordList } from "./hooks/word-list";
import { Breadcrumb } from "@/app/components";
import { emptyName } from "@/app/utilities";

interface Props {
  id: string;
}

export const ListBreadcrumb = ({ id }: Props): JSX.Element => {
  const { list } = useWordList();

  return (
    <Breadcrumb href={`/flashcard/list/${id}`}>
      {list?.name ?? emptyName}
    </Breadcrumb>
  );
};
