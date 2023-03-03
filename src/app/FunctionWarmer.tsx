"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { useEffectOnce, useInterval } from "react-use";
import configuration from "@/configuration.json.js";

// TODO Remove this component when we have enough users.
export const FunctionWarmer = (): null => {
  const router = useRouter();
  const prefetch = useCallback(() => {
    for (const path of configuration.warmUp.paths) {
      router.prefetch(path + "/" + window.crypto.randomUUID());
    }
  }, [router]);

  useEffectOnce(prefetch);
  useInterval(prefetch, configuration.warmUp.interval);

  return null;
};
