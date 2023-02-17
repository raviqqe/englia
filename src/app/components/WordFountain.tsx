"use client";

import { useRaf } from "react-use";
import words from "../../../data/fuse/words.json";

export const WordFountain = (): JSX.Element => {
  const raf = useRaf(1000);
  const words = useWords();

  return <div></div>;
};
