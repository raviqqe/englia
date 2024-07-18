"use client";

import { useRouter } from "next/navigation.js";
import { useEffect } from "react";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { authenticationController } from "~/main/client/authentication-controller.js";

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
