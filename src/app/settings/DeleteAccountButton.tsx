"use client";

import { MdDeleteForever } from "react-icons/md";
import { Button } from "../components/Button";
import { useApplication } from "../hooks/application";
import styles from "./DeleteAccountButton.module.scss";

interface IProps {
  disabled?: boolean;
  onClick?: () => void;
}

export const DeleteAccountButton = ({
  disabled,
  onClick,
}: IProps): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      className={styles.button}
      disabled={disabled}
      icon={<MdDeleteForever />}
      onClick={async () => {
        if (
          !application ||
          !(await application.authenticationController.isSignedIn()) ||
          !window.confirm("Are you sure to delete this account?")
        ) {
          return;
        }

        await application.authenticationController.deleteAccount();
        onClick?.();
      }}
    >
      Delete
    </Button>
  );
};
