"use client";

import { Breadcrumb } from "@/app/components";
import { useWordList } from "./hooks/word-list";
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
