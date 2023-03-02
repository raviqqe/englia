"use client";

import { useRouter } from "next/navigation";
import { useInterval } from "react-use";

const interval = 5000;
const paths = ["/about", "/search"];

// TODO Remove this component when we have enough users.
export const FunctionWarmer = (): null => {
  const router = useRouter();

  useInterval(() => {
    for (const path of paths) {
      router.prefetch(path + "/" + window.crypto.randomUUID());
    }
  }, interval);

  return null;
};
