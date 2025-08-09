import type { JSX } from "react";
import { DeleteAccountButton } from "./DeleteAccountButton.js";
import { SettingItem } from "./SettingItem.js";

export const AccountDeletionSettingItem = (): JSX.Element => (
  <SettingItem
    description="This deletes all data associated with the current account."
    title="Delete account"
  >
    <DeleteAccountButton />
  </SettingItem>
);
