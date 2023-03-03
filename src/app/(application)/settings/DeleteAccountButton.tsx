"use client";

import { Button, DeleteIcon } from "@/app/components/index.js";
import { useApplication, useSettings } from "@/app/hooks/index.js";

export const DeleteAccountButton = (): JSX.Element => {
  const application = useApplication();
  const { reload } = useSettings();

  return (
    <Button
      icon={<DeleteIcon />}
      onClick={async () => {
        if (
          !application ||
          !window.confirm("Are you sure to delete this account?")
        ) {
          return;
        }

        await application.accountDeleter.delete();
        reload();
      }}
      theme="dangerous"
    >
      Delete
    </Button>
  );
};
