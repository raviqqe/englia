"use client";

import { MdDeleteForever } from "react-icons/md";
import styles from "./DeleteAccountButton.module.scss";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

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
          !window.confirm("Are you sure to delete this account?")
        ) {
          return;
        }

        await application.accountDeleter.delete();
        onClick?.();
      }}
    >
      Delete
    </Button>
  );
};
