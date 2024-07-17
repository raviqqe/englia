"use client";

import { Button } from "@/app/components/Button.jsx";
import { DeleteIcon } from "@/app/components/icons/DeleteIcon.jsx";
import { useSettings } from "@/app/hooks/settings.jsx";
import { accountDeleter } from "@/main/client/account-deleter.js";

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
