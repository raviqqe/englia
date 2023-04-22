"use client";

import { useWordList } from "./hooks/word-list";
import { useFake } from "@/app/hooks";
import { emptyName } from "@/app/utilities";
import configuration from "@/configuration.json";

export const ListName = (): JSX.Element => {
  const { list } = useWordList();
  const fake = useFake();

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{fake ? configuration.fake.listName : list?.name ?? emptyName}</>;
};
