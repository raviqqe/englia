import { sleep } from "@raviqqe/loscore/async";
import { DependencyList, useEffect, useState } from "react";

export const useTimeout = (
  time: number,
  callback: () => void,
  dependencies: DependencyList,
): void => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount((count) => count + 1);
  }, dependencies);

  useEffect(() => {
    void sleep(time).then(() => {
      setCount((newCount) => {
        if (count === newCount) {
          callback();
        }

        return count;
      });
    });
  }, [time, callback, count]);
};
