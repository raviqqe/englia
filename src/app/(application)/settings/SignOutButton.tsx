"use client";

import { MdLogout } from "react-icons/md";
import styles from "./SignOutButton.module.scss";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { useRouter } from "next/navigation";

export const SignOutButton = (): JSX.Element => {
  const application = useApplication();
  const router = useRouter();

  return (
    <Button
      className={styles.button}
      icon={<MdLogout />}
      onClick={async () => {
        if (!application) {
          return;
        }

        await application.authenticationController.signOut();
        router.refresh();
      }}
    >
      Sign out
    </Button>
  );
};
