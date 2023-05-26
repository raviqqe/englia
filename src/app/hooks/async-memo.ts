import { DependencyList } from "react";
import { useAsync } from "react-use";

export const useAsyncMemo = <T>(
  callback: () => Promise<T>,
  dependencies: DependencyList
): T | undefined => {
  const { value } = useAsync(callback, dependencies);

  return value;
};
