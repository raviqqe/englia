"use client";

import { useAsync } from "react-use";
import configuration from "@/configuration.json.js";

// TODO Remove this component if service workers' performance bug is fixed.
export const ServiceWorker = (): null => {
  useAsync(async () => {
    if (configuration.serviceWorker) {
      return;
    }

    const registrations =
      await window.navigator.serviceWorker.getRegistrations();

    for (const registration of registrations) {
      await registration.unregister();
    }

    if (registrations.length) {
      window.location.reload();
    }
  }, []);

  return null;
};
