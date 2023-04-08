"use client";

import { isFirefox } from "react-device-detect";
import { useAsync } from "react-use";

// TODO Remove this component if service workers' performance bug is fixed on Firefox.
export const ServiceWorker = (): null => {
  useAsync(async () => {
    if (isFirefox) {
      for (const registration of await window.navigator.serviceWorker.getRegistrations()) {
        await registration.unregister();
      }
    }
  });

  return null;
};
