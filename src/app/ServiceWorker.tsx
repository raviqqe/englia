"use client";

import { useAsync } from "react-use";

// TODO Remove this component if service workers' performance bug is fixed.
export const ServiceWorker = (): null => {
  useAsync(async () => {
    for (const registration of await window.navigator.serviceWorker.getRegistrations()) {
      await registration.unregister();
    }
  }, []);

  return null;
};
