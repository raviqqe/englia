"use client";

import { useAsyncMemo } from "@/app/hooks.js";
import { emptyName } from "@/app/utilities.js";
import { wordListFinder } from "@/main/client.js";

interface Props {
  id: string;
}

export const ListName = ({ id }: Props): JSX.Element => {
  const list = useAsyncMemo(() => wordListFinder.find(id), [id]);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{list?.name ?? emptyName}</>;
};
