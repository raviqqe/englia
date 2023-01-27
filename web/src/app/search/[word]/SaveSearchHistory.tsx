"use client";

import { useSearchHistory } from "@/app/hooks";
import { useEffectOnce } from "react-use";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  const history = useSearchHistory();

  useEffectOnce(() => history.save(word));

  return null;
};
