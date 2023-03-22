"use client";

import { Loading } from "@/app/components";
import { useWordList } from "./hooks/word-list";
import { useEffect } from "react";

export default (): JSX.Element => {
  const { start } = useWordList();

  useEffect(() => {
    start?.();
  }, [start]);

  return <Loading />;
};
