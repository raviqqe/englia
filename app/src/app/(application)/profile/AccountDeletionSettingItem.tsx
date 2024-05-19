import { DeleteAccountButton } from "./DeleteAccountButton.jsx";
import { SettingItem } from "./SettingItem.jsx";

export const AccountDeletionSettingItem = (): JSX.Element => (
  <SettingItem
    description="This deletes all data associated with the current account."
    title="Delete account"
  >
    <DeleteAccountButton />
  </SettingItem>
);
