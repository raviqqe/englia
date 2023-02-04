"use client";

import { ReactNode } from "react";
import { Button } from "../components/Button";
import { useApplication } from "../hooks/application";
import { AuthenticationProvider } from "@/infrastructure/authentication-controller";

interface IProps {
  icon: ReactNode;
  name: string;
  provider: AuthenticationProvider;
  onClick?: () => void;
}

export const SignInButton = ({
  icon,
  name,
  provider,
  onClick,
}: IProps): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      icon={icon}
      onClick={async () => {
        await application?.authenticationController.signIn(provider);
        onClick?.();
      }}
    >
      Sign in with {name}
    </Button>
  );
};
