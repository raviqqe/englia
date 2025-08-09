import type { JSX } from "react";
import { Button } from "~/app/components/Button.js";
import { DeleteIcon } from "~/app/components/icons/DeleteIcon.js";
import { useSettings } from "~/app/hooks/settings.js";
import { accountDeleter } from "~/main/client/account-deleter.js";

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
