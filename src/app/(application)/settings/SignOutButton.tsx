"use client";

import { MdLogout } from "react-icons/md";
import { Button } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { authenticationController } from "@/entries/client/authentication-controller";

export const SignOutButton = (): JSX.Element => {
  const { reload } = useSettings();

  return (
    <Button
      icon={<MdLogout />}
      onClick={async () => {
        await authenticationController.signOut();
        reload();
      }}
      theme="secondary"
    >
      Sign out
    </Button>
  );
};
