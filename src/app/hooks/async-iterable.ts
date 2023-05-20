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
  const [value, setValue] = useState<T[] | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValue(null);
    setDone(false);
  }, [iterator]);

  const next = useMemo(
    () =>
      done
        ? async () => {
            // Do nothing.
          }
        : once(async () => {
            if (!iterator) {
              return;
            }

            setLoading(true);

            // This is to yield before the first cached batch as a workaround for a bug in react-infinite-scroll-hook.
            // This probably prevents a loading flag from being set back to false in a synchronous way.
            await sleep(0);
            const result = await iterator.next();

            if (!result.done) {
              setValue((value) => [
                ...(value ?? []),
                ...preprocess(result.value),
              ]);
            }

            setDone(result.done ?? false);

            setLoading(false);
          }),
    [preprocess, iterator, value, done]
  );

  return { done, loading, next, value };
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
  useAsync(next, [next]);

  return { done, loading, value };
};
