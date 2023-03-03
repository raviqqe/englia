"use client";

import { MdLogout } from "react-icons/md/index.js";
import { Button } from "@/app/components/index.js";
import { useApplication, useSettings } from "@/app/hooks/index.js";

export const SignOutButton = (): JSX.Element => {
  const application = useApplication();
  const { reload } = useSettings();

  return (
    <Button
      icon={<MdLogout />}
      onClick={async () => {
        if (!application) {
          return;
        }

        await application.authenticationController.signOut();
        reload();
      }}
      theme="secondary"
    >
      Sign out
    </Button>
  );
};
