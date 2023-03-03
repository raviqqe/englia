"use client";

import { Button, DeleteIcon } from "@/app/components/index";
import { useApplication, useSettings } from "@/app/hooks/index";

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
