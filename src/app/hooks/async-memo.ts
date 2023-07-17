"use client";

import { type DependencyList } from "react";
import { useAsync } from "react-use";

// TODO Replace with `use` and `cache` after the future release of React 18.
export const useAsyncMemo = <T>(
  callback: () => Promise<T>,
  dependencies?: DependencyList,
): T | undefined => {
  const { value } = useAsync(callback, dependencies ?? []);

  return value;
};
