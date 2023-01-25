"use client";

import type { Workbox } from "workbox-window";
import { useEffect } from "react";

declare global {
  interface Window {
    workbox?: Workbox;
  }
}

// TODO Remove this hack to install service workers.
// https://github.com/shadowwalker/next-pwa/issues/424
export const Pwa = () => {
  useEffect(() => {
    if (window.navigator?.serviceWorker) {
      window.workbox?.register();
    }
  }, []);

  return null;
};
