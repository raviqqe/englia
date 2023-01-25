"use client";

import type { Workbox } from "workbox-window";
import { useAsync } from "react-use";

declare global {
  interface Window {
    workbox?: Workbox;
  }
}

// TODO Remove this hack to install service workers.
// https://github.com/shadowwalker/next-pwa/issues/424
export const Pwa = () => {
  useAsync(
    () => window.navigator?.serviceWorker?.register("/sw.js", { scope: "/" }),
    []
  );

  return null;
};
