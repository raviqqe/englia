import { useEffect } from "react";
import { toast } from "~/app/utility/client.js";

const notify = () => {
  if (!window.navigator.onLine) {
    toast("Network offline. Please check connection.");
  }
};

export const NetworkStatus = (): null => {
  useEffect(() => {
    window.addEventListener("offline", notify);

    return () => window.removeEventListener("offline", notify);
  }, []);

  return null;
};
