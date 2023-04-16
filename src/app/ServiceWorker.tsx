"use client";

import { useAsync } from "react-use";
import configuration from "@/configuration.json";

// TODO Remove this component if service workers' performance bug is fixed.
export const ServiceWorker = (): null => {
  useAsync(async () => {
    if (!configuration.serviceWorker) {
      for (const registration of await window.navigator.serviceWorker.getRegistrations()) {
        await registration.unregister();
      }
    }
  }, []);

  return null;
};
