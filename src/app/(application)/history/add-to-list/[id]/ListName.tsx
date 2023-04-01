"use client";

import { useAsync } from "react-use";
import { emptyName } from "@/app/utilities";
import { wordListFinder } from "@/main/client";

interface Props {
  id: string;
}

export const ListName = ({ id }: Props): JSX.Element => {
  const { value: list } = useAsync(() => wordListFinder.find(id), []);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{list?.name ?? emptyName}</>;
};
