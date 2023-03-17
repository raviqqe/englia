"use client";

import { useAsync } from "react-use";
import type { Workbox } from "workbox-window";

declare global {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  interface Window {
    workbox?: Workbox;
  }
}

// TODO Remove this hack to install service workers.
// https://github.com/shadowwalker/next-pwa/issues/424
export const ServiceWorker = (): null => {
  useAsync(async () => {
    if (window.location.hostname === "localhost") {
      return;
    }

    await window.navigator.serviceWorker.register("/sw.js", { scope: "/" });
  }, []);

  return null;
};
