"use client";

import { sleep } from "@raviqqe/hidash/promise.js";
import { identity, once } from "lodash-unified";
import { useEffect, useMemo, useState } from "react";
import { useAsync } from "react-use";

interface AsyncIterableState<T> {
  value: T[] | null;
  done: boolean;
  loading: boolean;
  next: () => Promise<void>;
}

interface AutomaticAsyncIterableState<T> {
  done: boolean;
  value: T[] | null;
  loading: boolean;
}

const chunk = <T>(value: T) => [value];

export const useAsyncIterable = <T>(
  iterable?: AsyncIterable<T>
): AsyncIterableState<T> => usePreprocessedAsyncIterable(iterable, chunk);

export const useFlatAsyncIterable = <T>(
  iterable?: AsyncIterable<T[]>
): AsyncIterableState<T> => usePreprocessedAsyncIterable(iterable, identity);

const usePreprocessedAsyncIterable = <T, S>(
  iterable: AsyncIterable<S> | undefined,
  preprocess: (value: S) => T[]
): AsyncIterableState<T> => {
  const iterator = useMemo(
    () => iterable?.[Symbol.asyncIterator](),
    [iterable]
  );
  const [array, setArray] = useState<T[] | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setArray(null);
    setDone(false);
    setProgress(0);
  }, [iterator]);

  const next = useMemo(
    () =>
      once(async () => {
        if (!iterator) {
          return;
        }

        setLoading(true);

        // This is to yield before the first cached batch as a workaround for a bug in react-infinite-scroll-hook.
        // This probably prevents a loading flag from being set back to false in a synchronous way.
        await sleep(0);
        const result = await iterator.next();

        setArray((array) => [
          ...(array ?? []),
          ...(result.done ? [] : preprocess(result.value)),
        ]);
        setDone(result.done ?? false);

        setLoading(false);

        if (!result.done) {
          setProgress(progress + 1);
        }
      }),
    [preprocess, iterator, progress]
  );

  return { done, loading, next, value: array };
};

export const useAutomaticAsyncIterable = <T>(
  iterable?: AsyncIterable<T>
): AutomaticAsyncIterableState<T> =>
  useAutomaticAsyncIterableState(useAsyncIterable(iterable));

export const useAutomaticFlatAsyncIterable = <T>(
  iterable?: AsyncIterable<T[]>
): AutomaticAsyncIterableState<T> =>
  useAutomaticAsyncIterableState(useFlatAsyncIterable(iterable));

const useAutomaticAsyncIterableState = <T>({
  loading,
  done,
  next,
  value,
}: AsyncIterableState<T>): AutomaticAsyncIterableState<T> => {
  useAsync(async () => {
    await next();
  }, [next]);

  return { done, loading, value };
};
