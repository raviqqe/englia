"use client";

import * as configuration from "@dictionary/application/configuration";
import { useWordList } from "./hooks/word-list.jsx";
import { useFake } from "@/app/hooks/fake.js";
import { emptyName } from "@/app/utility.js";

export const ListName = (): JSX.Element => {
  const { list } = useWordList();
  const fake = useFake();

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{fake ? configuration.fake.listName : list?.name ?? emptyName}</>;
};
