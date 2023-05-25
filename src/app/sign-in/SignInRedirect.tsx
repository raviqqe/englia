"use client";

import { useRouter } from "next/navigation.js";
import { useEffect } from "react";
import { useAsync } from "react-use";
import { authenticationController } from "@/main/client.js";

export const SignInRedirect = (): null => {
  const router = useRouter();
  const { value } = useAsync(() => authenticationController.isSignedIn(), []);

  useEffect(() => {
    if (value) {
      router.push("/");
    }
  }, [router, value]);

  return null;
};
