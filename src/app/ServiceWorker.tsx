"use client";

import { useAsync } from "react-use";
import { Workbox } from "workbox-window";

export const ServiceWorker = (): null => {
  useAsync(async () => {
    if (
      !("serviceWorker" in window.navigator) ||
      window.location.hostname === "localhost"
    ) {
      return;
    }

    await new Workbox("/sw.js", { scope: "/" }).register();
  }, []);

  return null;
};
