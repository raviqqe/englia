"use client";

import { useRouter } from "next/navigation";
import { MdDeleteForever } from "react-icons/md";
import styles from "./DeleteAccountButton.module.scss";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const DeleteAccountButton = (): JSX.Element => {
  const application = useApplication();
  const router = useRouter();

  return (
    <Button
      className={styles.button}
      icon={<MdDeleteForever />}
      onClick={async () => {
        if (
          !application ||
          !window.confirm("Are you sure to delete this account?")
        ) {
          return;
        }

        await application.accountDeleter.delete();
        router.refresh();
      }}
    >
      Delete
    </Button>
  );
};
