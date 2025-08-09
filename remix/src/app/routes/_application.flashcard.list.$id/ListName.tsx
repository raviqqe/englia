import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { useFake } from "~/app/hooks/fake.js";
import { emptyName } from "~/app/utility.js";
import { useWordList } from "./hooks/word-list.js";

export const ListName = (): JSX.Element => {
  const { list } = useWordList();
  const fake = useFake();

  
  return <>{fake ? configuration.fake.listName : (list?.name ?? emptyName)}</>;
};
