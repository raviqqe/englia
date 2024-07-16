"use client";

import { useRouter } from "next/navigation.js";
import { useEffect } from "react";
import { useSettings } from "@/app/hooks/settings.jsx";

export const SubscriptionGuard = (): null => {
  const { signedIn, subscribed, loading } = useSettings();
  const router = useRouter();

  useEffect(() => {
    if (!loading.signedIn && !loading.subscribed && (!signedIn || subscribed)) {
      router.push("/profile");
    }
  }, [signedIn, subscribed, loading.signedIn, loading.subscribed, router]);

  return null;
};
