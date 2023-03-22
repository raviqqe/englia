"use client";

import { useEffect } from "react";
import { useWordList } from "./hooks/word-list";
import { Loading } from "@/app/components";

export default (): JSX.Element => {
  const { next, loading } = useWordList();

  useEffect(() => {
    if (!loading) {
      next();
    }
  }, [loading, next]);

  return <Loading />;
};
