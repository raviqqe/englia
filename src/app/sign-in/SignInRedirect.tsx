"use client";

import { useRouter } from "next/navigation.js";
import { useEffect } from "react";
import { authenticationController } from "@/main/client.js";
import { useAsyncMemo } from "../hooks.js";

export const SignInRedirect = (): null => {
  const router = useRouter();
  const signedIn = useAsyncMemo(() => authenticationController.isSignedIn());

  useEffect(() => {
    if (signedIn) {
      router.push("/");
    }
  }, [router, signedIn]);

  return null;
};
