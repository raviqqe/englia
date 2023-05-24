"use client";

import { useEffect } from "react";
import { useWordList } from "./hooks/word-list";
import { Loading } from "@/app/components";

export const runtime = "edge";

export default (): JSX.Element => {
  const { start } = useWordList();

  useEffect(() => {
    start?.();
  }, [start]);

  return <Loading />;
};
