"use client";

import { MdDeleteForever } from "react-icons/md";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const DeleteAccountButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      theme="dangerous"
      icon={<MdDeleteForever />}
      onClick={async () => {
        if (
          !application ||
          !window.confirm("Are you sure to delete this account?")
        ) {
          return;
        }

        await application.accountDeleter.delete();
        window.location.reload();
      }}
    >
      Delete
    </Button>
  );
};
