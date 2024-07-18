"use client";

import { type AuthenticationProvider } from "@dictionary/domain";
import { type ReactNode } from "react";
import { Button } from "../Button.jsx";
import { useSettings } from "~/app/hooks/settings.jsx";
import { signInHandler } from "~/main/client/sign-in-handler.js";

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
        await signInHandler.signIn(provider);
        reload();
      }}
    >
      Sign in with {name}
    </Button>
  );
};
