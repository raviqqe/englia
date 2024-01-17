"use client";

import { useEffect } from "react";
import { useWordList } from "./hooks/word-list.jsx";
import { Loading } from "@/app/components/Loading.jsx";

export const runtime = "experimental-edge";

export default (): JSX.Element => {
  const { start } = useWordList();

  useEffect(() => {
    start?.();
  }, [start]);

  return <Loading />;
};
