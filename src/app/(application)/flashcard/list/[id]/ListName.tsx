"use client";

import { useWordList } from "./hooks/word-list.js";
import { useFake } from "@/app/hooks.js";
import { emptyName } from "@/app/utilities.js";
import configuration from "@/configuration.json.js";

export const ListName = (): JSX.Element => {
  const { list } = useWordList();
  const fake = useFake();

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{fake ? configuration.fake.listName : list?.name ?? emptyName}</>;
};
