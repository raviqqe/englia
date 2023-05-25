"use client";

import { useEffect } from "react";
import { useWordList } from "./hooks/word-list.jsx";
import { Loading } from "@/app/components.js";

export const runtime = "edge";

export default (): JSX.Element => {
  const { start } = useWordList();

  useEffect(() => {
    start?.();
  }, [start]);

  return <Loading />;
};
