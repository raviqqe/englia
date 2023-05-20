"use client";

import { useAsync } from "react-use";

export const ServiceWorker = (): null => {
  useAsync(async () => {
    await window.navigator.serviceWorker.register("/service-worker.js");
  }, []);

  return null;
};
