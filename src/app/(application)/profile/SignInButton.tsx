"use client";

import { type ReactNode } from "react";
import { Button } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { type AuthenticationProvider } from "@/infrastructure";
import { authenticationController } from "@/main/client";

interface Props {
  icon: ReactNode;
  name: string;
  provider: AuthenticationProvider;
}

export const SignInButton = ({ icon, name, provider }: Props): JSX.Element => {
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
