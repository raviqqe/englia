import { useNavigate } from "@remix-run/react";
import { useEffect } from "react";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { authenticationController } from "~/main/client/authentication-controller.js";

export const useSignInRedirect = (): void => {
  const navigate = useNavigate();
  const signedIn = useAsyncMemo(() => authenticationController.isSignedIn());

  useEffect(() => {
    if (signedIn) {
      navigate("/");
    }
  }, [navigate, signedIn]);
};
