"use client";

import { useRouter } from "next/navigation.js";
import { useEffect } from "react";
import { useSettings } from "@/app/hooks/index.js";

export const SubscriptionGuard = (): null => {
  const { signedIn, subscribed, loading } = useSettings();
  const router = useRouter();

  useEffect(() => {
    if (!loading.signedIn && !loading.subscribed && (!signedIn || subscribed)) {
      router.push("/settings");
    }
  }, [signedIn, subscribed, loading.signedIn, loading.subscribed]);

  return null;
};
