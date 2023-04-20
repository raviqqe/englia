"use client";

import { toast } from "@/app/utilities/client";
import { useEffect } from "react";

const notify = () => {
  if (!window.navigator.onLine) {
    toast("Network offline. Please check connection.");
  }
};

export const NetworkStatus = (): null => {
  useEffect(() => {
    window.addEventListener("offline", notify);

    return () => window.removeEventListener("offline", notify);
  });

  return null;
};
