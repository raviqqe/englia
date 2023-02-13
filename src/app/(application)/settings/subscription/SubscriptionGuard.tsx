"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSettings } from "@/app/hooks";

export const SubscriptionGuard = (): null => {
  const { signedIn, subscribed } = useSettings();
  const router = useRouter();

  useEffect(() => {
    if (signedIn === false || subscribed) {
      router.push("/settings");
    }
  }, [signedIn, subscribed]);

  return null;
};
