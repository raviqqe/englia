"use client";

import { isFirefox } from "react-device-detect";
import { useInterval } from "react-use";

const interval = 5000;

// TODO Remove this component if service workers' performance bug is fixed on Firefox.
export const ServiceWorker = (): null => {
  useInterval(async () => {
    if (isFirefox) {
      for (const registration of await window.navigator.serviceWorker.getRegistrations()) {
        await registration.unregister();
      }
    }
  }, interval);

  return null;
};
