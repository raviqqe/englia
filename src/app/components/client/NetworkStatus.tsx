"use client";

import { useEffectOnce } from "react-use";
import { toast } from "@/app/utilities/client.js";

const notify = () => {
  if (!window.navigator.onLine) {
    toast("Network offline. Please check connection.");
  }
};

export const NetworkStatus = (): null => {
  useEffectOnce(() => {
    window.addEventListener("offline", notify);

    return () => window.removeEventListener("offline", notify);
  });

  return null;
};
