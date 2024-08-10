import { type AsyncState, useAsync, useToggle } from "@raviqqe/react-hooks";
import { type DependencyList } from "react";

export const useAsyncRetry = <T>(
  callback: () => Promise<T>,
  dependencies?: DependencyList,
): AsyncState<T> & { retry: () => void } => {
  const [on, retry] = useToggle(false);

  const state = useAsync(callback, [on, ...(dependencies ?? [])]);

  return { retry, ...state };
};
