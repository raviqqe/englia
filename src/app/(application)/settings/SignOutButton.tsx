"use client";

import { MdLogout } from "react-icons/md";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import styles from "./SignOutButton.module.scss";

interface IProps {
  onClick?: () => void;
}

export const SignOutButton = ({ onClick }: IProps): JSX.Element => {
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
        onClick?.();
      }}
    >
      Sign out
    </Button>
  );
};
