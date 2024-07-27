import {
  type DependencyList,
  startTransition,
  useEffect,
  useState,
} from "react";

export const useAsyncRetry = <T>(
  callback: () => Promise<T>,
  dependencies?: DependencyList,
): { value: T | undefined; loading: boolean; retry: () => void } => {
  const [value, setValue] = useState<T | undefined>(undefined);
  const [count, setCount] = useState(0);
  const [on, setOn] = useState(false);

  useEffect(() => {
    startTransition(() => setCount((count) => count + 1));

    void callback()
      .then((value) => startTransition(() => setValue(value)))
      .finally(() => startTransition(() => setCount((count) => count - 1)));
  }, [callback, on, ...(dependencies ?? [])]);

  return { loading: !!count, retry: () => setOn((on) => !on), value };
};
