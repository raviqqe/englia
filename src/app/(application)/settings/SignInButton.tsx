"use client";

import { type ReactNode } from "react";
import { Button } from "@/app/components/index";
import { useApplication, useSettings } from "@/app/hooks/index";
import { type AuthenticationProvider } from "@/infrastructure/authentication-controller";

interface IProps {
  icon: ReactNode;
  name: string;
  provider: AuthenticationProvider;
}

export const SignInButton = ({ icon, name, provider }: IProps): JSX.Element => {
  const application = useApplication();
  const { reload } = useSettings();

  return (
    <Button
      icon={icon}
      onClick={async () => {
        await application?.authenticationController.signIn(provider);
        reload();
      }}
    >
      Sign in with {name}
    </Button>
  );
};
