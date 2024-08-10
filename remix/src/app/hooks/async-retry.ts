import {
  type DependencyList,
  startTransition,
  useEffect,
  useState,
} from "react";
import { useToggle } from "@raviqqe/react-hooks";

interface AsyncRetry<T> {
  error: unknown;
  value: T | undefined;
  loading: boolean;
  retry: () => void;
}

export const useAsyncRetry = <T>(
  callback: () => Promise<T>,
  dependencies?: DependencyList,
): AsyncRetry<T> => {
  const [value, setValue] = useState<T | undefined>(undefined);
  const [count, setCount] = useState(0);
  const [on, retry] = useToggle(false);
  const [error, setError] = useState<unknown>(undefined);

  useEffect(() => {
    startTransition(() => setCount((count) => count + 1));

    void callback()
      .then((value) => startTransition(() => setValue(value)))
      .catch((error) => startTransition(() => setError(error)))
      .finally(() => startTransition(() => setCount((count) => count - 1)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, ...(dependencies ?? [])]);

  return {
    error,
    loading: !!count,
    retry,
    value,
  };
};
