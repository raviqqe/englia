"use client";

import { useRouter } from "next/navigation";
import { useInterval } from "react-use";
import configuration from "@/configuration.json";

// TODO Remove this component when we have enough users.
export const FunctionWarmer = (): null => {
  const router = useRouter();

  useInterval(() => {
    for (const path of configuration.warmUp.paths) {
      router.prefetch(path + "/" + window.crypto.randomUUID());
    }
  }, configuration.warmUp.interval);

  return null;
};
