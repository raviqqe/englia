"use client";

import { useState } from "react";
import reactUse from "react-use";

const { useEffectOnce } = reactUse;

type ShareFunction = (url: string) => Promise<void>;

export const useShare = (): ShareFunction | null => {
  const [share, setShare] = useState<ShareFunction | null>(null);

  useEffectOnce(() => {
    if (!window.navigator.share) {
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
