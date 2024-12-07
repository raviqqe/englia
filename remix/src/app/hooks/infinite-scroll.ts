import { Ref } from "react";
import { useVisible } from "./visible";

export const useInfiniteScroll = (
  callback: () => void | Promise<void>,
): Ref<HTMLDivElement> => {
  const { ref } = useVisible();
  return ref;
};
