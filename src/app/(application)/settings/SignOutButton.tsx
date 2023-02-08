"use client";

import { MdLogout } from "react-icons/md";
import styles from "./SignOutButton.module.scss";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const SignOutButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      className={styles.button}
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
