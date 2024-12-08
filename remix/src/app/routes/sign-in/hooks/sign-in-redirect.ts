import { useAsyncMemo } from "@raviqqe/react-hooks";
import { useNavigate } from "react-router";
import { useAsync } from "react-use";
import { authenticationController } from "~/main/client/authentication-controller.js";

export const useSignInRedirect = (): void => {
  const navigate = useNavigate();
  const signedIn = useAsyncMemo(() => authenticationController.isSignedIn());

  useAsync(async () => {
    if (signedIn) {
      await navigate("/");
    }
  }, [navigate, signedIn]);
};
