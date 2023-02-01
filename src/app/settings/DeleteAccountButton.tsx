"use client";

import { MdDeleteForever } from "react-icons/md";
import { Button } from "../components/Button";
import { useApplication } from "../hooks/application";
import styles from "./DeleteAccountButton.module.scss";

interface IProps {
  onClick?: () => void;
}

export const DeleteAccountButton = ({ onClick }: IProps): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      className={styles.button}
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
