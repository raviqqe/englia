"use client";

import { use, useMemo } from "react";
import { emptyName } from "@/app/utilities.js";
import { wordListFinder } from "@/main/client.js";

interface Props {
  id: string;
}

export const ListName = ({ id }: Props): JSX.Element => {
  const promise = useMemo(() => wordListFinder.find(id), []);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{use(promise)?.name ?? emptyName}</>;
};
