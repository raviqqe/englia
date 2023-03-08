"use client";

import { type ReactNode } from "react";
import { Button } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { type AuthenticationProvider } from "@/infrastructure";
import { authenticationController } from "@/entries/client/authentication-controller";

interface IProps {
  icon: ReactNode;
  name: string;
  provider: AuthenticationProvider;
}

export const SignInButton = ({ icon, name, provider }: IProps): JSX.Element => {
  const { reload } = useSettings();

  return (
    <Button
      icon={icon}
      onClick={async () => {
        await authenticationController.signIn(provider);
        reload();
      }}
    >
      Sign in with {name}
    </Button>
  );
};
