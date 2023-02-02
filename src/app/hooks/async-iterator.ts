import { useCallback, useEffect, useState } from "react";

export const useAsyncIterator = <T>(
  iterator?: AsyncIterator<T[], void>
): {
  value: T[] | null;
  done: boolean;
  loading: boolean;
  next: () => Promise<void>;
} => {
  const [array, setArray] = useState<T[] | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => setArray(null), [iterator]);

  const next = useCallback(async () => {
    if (!iterator) {
      return;
    }

    setLoading(true);

    const result = await iterator.next();

    setArray((array) => [
      ...(array ?? []),
      ...(result.value ? result.value : []),
    ]);
    setDone(result.done ?? false);

    setLoading(false);
  }, [iterator]);

  return { done, loading, next, value: array };
};
