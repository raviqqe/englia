import { DeleteAccountButton } from "./DeleteAccountButton";
import { SettingItem } from "./SettingItem";

export const AccountDeletionSettingItem = (): JSX.Element => (
  <SettingItem
    description={
      <>This deletes all data associated with the current account.</>
    }
    title="Delete account"
  >
    <DeleteAccountButton />
  </SettingItem>
);
