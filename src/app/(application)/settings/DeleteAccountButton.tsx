"use client";

import { MdDeleteForever } from "react-icons/md";
import { Button } from "@/app/components";
import { useApplication, useSettings } from "@/app/hooks";

export const DeleteAccountButton = (): JSX.Element => {
  const application = useApplication();
  const { reload } = useSettings();

  return (
    <Button
      icon={<MdDeleteForever />}
      onClick={async () => {
        if (
          !application ||
          !window.confirm("Are you sure to delete this account?")
        ) {
          return;
        }

        await application.accountDeleter.delete();
        await reload();
      }}
      theme="dangerous"
    >
      Delete
    </Button>
  );
};
