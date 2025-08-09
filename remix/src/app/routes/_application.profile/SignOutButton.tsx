import type { JSX } from "react";
import { MdLogout } from "react-icons/md";
import { Button } from "~/app/components/Button.js";
import { useSettings } from "~/app/hooks/settings.js";
import { signOutHandler } from "~/main/client/sign-out-handler.js";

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
