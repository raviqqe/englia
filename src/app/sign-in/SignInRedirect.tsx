"use client";

import { authenticationController } from "@/main/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAsync } from "react-use";

export const SignInRedirect = (): null => {
  const router = useRouter();
  const { value } = useAsync(() => authenticationController.isSignedIn(), []);

  useEffect(() => {
    if (value) {
      router.push("/");
    }
  }, [value]);

  return null;
};
