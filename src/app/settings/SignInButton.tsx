"use client";

import { AuthenticationProvider } from "@/infrastructure/authentication-controller";
import { ReactNode } from "react";
import { Button } from "../components/Button";
import { useApplication } from "../hooks/application";

interface IProps {
  icon: ReactNode;
  name: string;
  provider: AuthenticationProvider;
}

export const SignInButton = ({ icon, name, provider }: IProps): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      icon={icon}
      onClick={() => application?.authenticationController.signIn(provider)}
    >
      Sign In with {name}
    </Button>
  );
};
