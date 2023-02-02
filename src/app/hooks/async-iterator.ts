import { useCallback, useEffect, useState } from "react";

export const useAsyncIterator = <T extends {}>(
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
    setLoading(false);

    if (result.done) {
      setDone(true);
      return;
    }

    setArray((array) => [...(array ?? []), ...result.value]);
  }, [iterator]);

  return {
    value: array,
    done,
    loading,
    next,
  };
};
