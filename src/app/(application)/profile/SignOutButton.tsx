"use client";

import { MdLogout } from "react-icons/md/index.esm.js";
import { Button } from "@/app/components.js";
import { useSettings } from "@/app/hooks.js";
import { signOutHandler } from "@/main/client.js";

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
