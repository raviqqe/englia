"use client";

import { type DependencyList } from "react";
import reactUse from "react-use";

const { useAsync } = reactUse;

// TODO Replace with `use` and `cache` after the future release of React 18.
export const useAsyncMemo = <T>(
  callback: () => Promise<T>,
  dependencies?: DependencyList,
): T | undefined => {
  const { value } = useAsync(callback, dependencies ?? []);

  return value;
};
