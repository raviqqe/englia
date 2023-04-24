"use client";

import { Button, DeleteIcon } from "@/app/components.js";
import { useSettings } from "@/app/hooks.js";
import { accountDeleter } from "@/main/client.js";

export const DeleteAccountButton = (): JSX.Element => {
  const { reload } = useSettings();

  return (
    <Button
      icon={<DeleteIcon />}
      onClick={async () => {
        if (!window.confirm("Are you sure to delete this account?")) {
          return;
        }

        await accountDeleter.delete();
        reload();
      }}
      theme="dangerous"
    >
      Delete
    </Button>
  );
};
