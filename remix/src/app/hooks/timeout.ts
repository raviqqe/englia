import { sleep } from "@raviqqe/loscore/async";
import { DependencyList, useEffect, useState } from "react";

export const useTimeout = (
  time: number,
  callback: () => void,
  dependencies: DependencyList,
): void => {
  const [, setCallback] = useState({ callback });

  useEffect(() => {
    void sleep(time).then(() => {
      setCallback((state) => {
        if (callback === state.callback) {
          callback();
        }

        return state;
      });
    });
  }, [time, callback, ...(dependencies ?? [])]);
};
