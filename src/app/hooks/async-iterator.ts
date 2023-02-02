import { useEffect, useState } from "react";

export const useAsyncIterator = <T extends {}>(
  iterator?: AsyncIterator<T[], void>
): { value: T[]; load: () => Promise<void> } => {
  const [array, setArray] = useState<T[]>([]);

  useEffect(() => setArray([]), [iterator]);

  return {
    value: array,
    load: async () => {
      if (!iterator) {
        return;
      }

      const result = await iterator.next();

      if (result.done) {
        return;
      }

      setArray([...array, ...result.value]);
    },
  };
};
