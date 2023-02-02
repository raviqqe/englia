import { useEffect, useState } from "react";

export const useAsyncIterator = <T extends {}>(
  iterator?: AsyncIterator<T[], void>
): { value: T[]; done: boolean; next: () => Promise<void> } => {
  const [array, setArray] = useState<T[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => setArray([]), [iterator]);

  return {
    value: array,
    done,
    next: async () => {
      if (!iterator) {
        return;
      }

      const result = await iterator.next();

      if (result.done) {
        setDone(true);
        return;
      }

      setArray([...array, ...result.value]);
    },
  };
};
