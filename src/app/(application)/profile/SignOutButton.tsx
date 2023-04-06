"use client";

import { MdLogout } from "react-icons/md";
import { Button } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { signOutHandler } from "@/main/client";

export const SignOutButton = (): JSX.Element => {
  const { reload } = useSettings();

  return (
    <Button
      icon={<MdLogout />}
      onClick={async () => {
        await signOutHandler.signOut();
        reload();
      }}
      theme="secondary"
    >
      Sign out
    </Button>
  );
};
