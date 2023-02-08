"use client";

import { ReactNode } from "react";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { AuthenticationProvider } from "@/infrastructure/authentication-controller";
import { useRouter } from "next/navigation";

interface IProps {
  icon: ReactNode;
  name: string;
  provider: AuthenticationProvider;
}

export const SignInButton = ({ icon, name, provider }: IProps): JSX.Element => {
  const application = useApplication();
  const router = useRouter();

  return (
    <Button
      icon={icon}
      onClick={async () => {
        await application?.authenticationController.signIn(provider);
        router.refresh();
      }}
    >
      Sign in with {name}
    </Button>
  );
};
