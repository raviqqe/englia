import { useCallback, useEffect, useState } from "react";

export const useAsyncIterable = <T>(
  iterable?: AsyncIterable<T[]>
): {
  value: T[] | null;
  done: boolean;
  loading: boolean;
  next: () => Promise<void>;
} => {
  const [array, setArray] = useState<T[] | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => setArray(null), [iterable]);

  const next = useCallback(async () => {
    if (!iterable) {
      return;
    }

    setLoading(true);

    const result = await iterable[Symbol.asyncIterator]().next();

    setArray((array) => [
      ...(array ?? []),
      ...(result.value ? result.value : []),
    ]);
    setDone(result.done ?? false);

    setLoading(false);
  }, [iterable]);

  return { done, loading, next, value: array };
};
