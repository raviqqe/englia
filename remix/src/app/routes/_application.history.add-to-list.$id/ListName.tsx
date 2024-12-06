import { type JSX } from "react";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { emptyName } from "~/app/utility.js";
import { wordListFinder } from "~/main/client/word-list-finder.js";

interface Props {
  id: string;
}

export const ListName = ({ id }: Props): JSX.Element => {
  const list = useAsyncMemo(() => wordListFinder.find(id), [id]);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{list?.name ?? emptyName}</>;
};
