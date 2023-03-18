"use client";

import { range } from "lodash-unified";
import { useRouter } from "next/navigation";
import { useAsync } from "react-use";
import configuration from "@/configuration.json";
import { sleep } from "@raviqqe/hidash";

// TODO Remove this component when we have enough users.
export const FunctionWarmer = (): null => {
  const router = useRouter();

  useAsync(async () => {
    for (const _ of range(
      0,
      configuration.warmUp.duration,
      configuration.warmUp.interval
    )) {
      for (const path of configuration.warmUp.paths) {
        router.prefetch(path + "/" + window.crypto.randomUUID());
      }

      await sleep(configuration.warmUp.interval);
    }
  }, [router]);

  return null;
};
