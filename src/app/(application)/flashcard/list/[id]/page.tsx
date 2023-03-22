"use client";

import { Loading } from "@/app/components";
import { useWordList } from "./hooks/word-list";
import { useEffect } from "react";

export default (): JSX.Element => {
  const { next, loading, words } = useWordList();

  useEffect(() => {
    if (!loading && !words.length) {
      next();
    }
  }, [next, loading, words]);

  return <Loading />;
};
