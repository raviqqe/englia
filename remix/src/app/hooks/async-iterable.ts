import { identity, once } from "@raviqqe/loscore";
import { sleep } from "@raviqqe/loscore/async";
import { useCallback, useEffect, useMemo, useState } from "react";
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
  error: unknown;
}

const chunk = <T>(value: T) => [value];

export const useAsyncIterable = <T>(
  iterable?: AsyncIterable<T>,
): AsyncIterableState<T> => usePreprocessedAsyncIterable(iterable, chunk);

export const useFlatAsyncIterable = <T>(
  iterable?: AsyncIterable<T[]>,
): AsyncIterableState<T> => usePreprocessedAsyncIterable(iterable, identity);

const usePreprocessedAsyncIterable = <T, S>(
  iterable: AsyncIterable<S> | undefined,
  preprocess: (value: S) => T[],
): AsyncIterableState<T> => {
  const [state, setState] = useState<{
    iterator: AsyncIterator<S>;
    value: T[];
  } | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!iterable) {
      return;
    }

    setState({ iterator: iterable[Symbol.asyncIterator](), value: [] });
    setDone(false);
  }, [iterable]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const next = useCallback(
    once(async () => {
      if (!state) {
        return;
      }

      setLoading(true);

      // This is to yield before the first cached batch as a workaround for a bug in react-infinite-scroll-hook.
      // This probably prevents a loading flag from being set back to false in a synchronous way.
      await sleep(0);
      const result = await state.iterator.next();
      const { iterator } = state;

      setState((state) =>
        state?.iterator === iterator
          ? {
              ...state,
              value: [
                ...(state.value ?? []),
                ...(result.done ? [] : preprocess(result.value)),
              ],
            }
          : state,
      );
      setDone(result.done ?? false);
      setLoading(false);
    }),
    [preprocess, state],
  );

  return { done, loading, next, value: state?.value ?? null };
};

export const useAutomaticAsyncIterable = <T>(
  iterable?: AsyncIterable<T>,
): AutomaticAsyncIterableState<T> =>
  useAutomaticAsyncIterableState(useAsyncIterable(iterable));

export const useAutomaticFlatAsyncIterable = <T>(
  iterable?: AsyncIterable<T[]>,
): AutomaticAsyncIterableState<T> =>
  useAutomaticAsyncIterableState(useFlatAsyncIterable(iterable));

const useAutomaticAsyncIterableState = <T>({
  loading,
  done,
  next,
  value,
}: AsyncIterableState<T>): AutomaticAsyncIterableState<T> => {
  const { error } = useAsync(next, [next]);

  return { done, error, loading, value };
};
