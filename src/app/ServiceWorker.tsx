"use client";

import { useAsync } from "react-use";

export const ServiceWorker = (): null => {
  useAsync(async () => {
    for (const registration of await window.navigator.serviceWorker.getRegistrations()) {
      await registration.unregister();
    }
  });

  return null;
};
