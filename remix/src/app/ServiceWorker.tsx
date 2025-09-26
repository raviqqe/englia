"use client";

import { useAsync } from "@raviqqe/react-hooks";

export const ServiceWorker = (): null => {
  useAsync(async () => {
    await window.navigator.serviceWorker.register("/service-worker.js");
  }, []);

  return null;
};
