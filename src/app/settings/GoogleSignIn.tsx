"use client";

import { FaGoogle } from "react-icons/fa";
import { Button } from "../components/Button";
import { useApplication } from "../hooks/application";

export const GoogleSignIn = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      icon={<FaGoogle />}
      onClick={() => application?.authenticationController.signIn("google")}
    >
      Sign in with Google
    </Button>
  );
};
