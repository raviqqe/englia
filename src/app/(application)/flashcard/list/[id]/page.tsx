"use client";

import { Loading } from "@/app/components";
import { useWordList } from "./hooks/word-list";
import { useEffect } from "react";

export default (): JSX.Element => {
  const { next, loading } = useWordList();

  useEffect(() => {
    if (!loading) {
      next();
    }
  }, [next, loading]);

  return <Loading />;
};
