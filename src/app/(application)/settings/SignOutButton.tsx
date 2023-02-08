"use client";

import { MdLogout } from "react-icons/md";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const SignOutButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      theme="secondary"
      icon={<MdLogout />}
      onClick={async () => {
        if (!application) {
          return;
        }

        await application.authenticationController.signOut();
        window.location.reload();
      }}
    >
      Sign out
    </Button>
  );
};
