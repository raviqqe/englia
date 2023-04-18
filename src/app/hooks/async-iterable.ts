"use client";

import { sleep } from "@raviqqe/hidash";
import { useCallback, useEffect, useState } from "react";
import { useAsync } from "react-use";

export const useChunkedAsyncIterable = <T>(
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

  useEffect(() => {
    setArray(null);
    setDone(false);
  }, [iterable]);

  const next = useCallback(async () => {
    if (!iterable) {
      return;
    }

    setLoading(true);

    // This is to yield before the first cached batch as a workaround for a bug in react-infinite-scroll-hook.
    // This probably prevents a loading flag from being set back to false in a synchronous way.
    await sleep(0);

    const result = await iterable[Symbol.asyncIterator]().next();

    setArray((array) => [
      ...(array ?? []),
      ...(result.done ? [] : result.value),
    ]);
    setDone(result.done ?? false);

    setLoading(false);
  }, [iterable]);

  return { done, loading, next, value: array };
};

export const useAutomaticChunkedAsyncIterable = <T>(
  iterable?: AsyncIterable<T[]>
): { value: T[] | null; loading: boolean } => {
  const { value, loading, next } = useChunkedAsyncIterable(iterable);

  useAsync(async () => {
    if (!loading) {
      await next();
    }
  }, [loading, next]);

  return { loading, value };
};
