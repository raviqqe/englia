"use client";

import { useEffectOnce } from "react-use";
import { useSearchHistory } from "@/app/hooks";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  const history = useSearchHistory();

  useEffectOnce(() => history.save(word));

  return null;
};
