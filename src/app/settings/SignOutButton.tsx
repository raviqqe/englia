"use client";

import { Button } from "../components/Button";
import { useApplication } from "../hooks/application";
import { MdLogout } from "react-icons/md";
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
      Sign Out
    </Button>
  );
};
