import { Ref } from "react";
import { useVisible } from "./visible";
import { useAsync } from "@raviqqe/react-hooks";

export const useInfiniteScroll = (
  callback: () => void | Promise<void>,
): Ref<HTMLDivElement> => {
  const { ref, visible } = useVisible();

  useAsync(async () => {
    if (visible) {
      await callback();
    }
  }, [callback, visible]);

  return ref;
};
