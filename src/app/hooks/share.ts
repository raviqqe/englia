"use client";

import { useState } from "react";
import { useEffectOnce } from "react-use";

type ShareFunction = (url: string) => Promise<void>;

export const useShare = (): ShareFunction | null => {
  const [share, setShare] = useState<ShareFunction | null>(null);

  useEffectOnce(() => {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (!window.navigator.canShare?.({ url: location.origin })) {
      return;
    }

    setShare(() => async (url: string) => {
      try {
        await window.navigator.share({ url });
      } catch (error) {
        if (error instanceof Error && error.message === "Share canceled") {
          return;
        }

        throw error;
      }
    });
  });

  return share;
};
