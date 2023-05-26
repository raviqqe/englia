"use client";

import { useRouter } from "next/navigation.js";
import { use, useEffect, useMemo } from "react";
import { authenticationController } from "@/main/client.js";

export const SignInRedirect = (): null => {
  const router = useRouter();
  const signedIn = use(
    useMemo(() => authenticationController.isSignedIn(), [])
  );

  useEffect(() => {
    if (signedIn) {
      router.push("/");
    }
  }, [router, signedIn]);

  return null;
};
