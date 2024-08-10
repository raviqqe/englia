import { useAsync } from "@raviqqe/react-hooks";
import { type DependencyList } from "react";

// TODO Replace with `use` and `cache` after the future release of React 18.
export const useAsyncMemo = <T>(
  callback: () => Promise<T>,
  dependencies?: DependencyList,
): T | undefined => {
  const state = useAsync(callback, dependencies ?? []);

  return "value" in state ? state.value : undefined;
};
