"use client";

import { emptyName } from "@/app/utilities.js";
import { wordListFinder } from "@/main/client.js";
import { cache, use } from "react";

const findList = cache((id: string) => wordListFinder.find(id));

interface Props {
  id: string;
}

export const ListName = ({ id }: Props): JSX.Element => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>{use(findList(id))?.name ?? emptyName}</>
);
