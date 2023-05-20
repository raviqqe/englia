"use client";

import { sleep } from "@raviqqe/hidash/promise.js";
import { identity } from "lodash-unified";
import { useCallback, useEffect, useState } from "react";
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
  const [array, setArray] = useState<T[] | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setArray(null);
    setDone(false);
  }, [iterable]);

  const next = useCallback(async () => {
    if (!iterable || loading || done) {
      return;
    }

    console.log("SET LOADING");
    setLoading(true);

    // This is to yield before the first cached batch as a workaround for a bug in react-infinite-scroll-hook.
    // This probably prevents a loading flag from being set back to false in a synchronous way.
    await sleep(1);

    console.log("START LOADING");
    const result = await iterable[Symbol.asyncIterator]().next();
    console.log("END LOADING");

    setArray((array) => [
      ...(array ?? []),
      ...(result.done ? [] : preprocess(result.value)),
    ]);
    setDone(result.done ?? false);

    console.log("UNSET LOADING");
    setLoading(false);
  }, [iterable, preprocess, loading, done]);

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
    if (!loading && !done) {
      console.log("NEXT CALL");
      await next();
    }
  }, [loading, done, next]);

  console.log({ loading, done, value });

  return { done, loading, value };
};
