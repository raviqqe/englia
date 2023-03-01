import { DarkModeInput } from "./DarkModeInput";
import { SettingItem } from "./SettingItem";

export const DarkModeSettingItem = (): JSX.Element => (
  <SettingItem title="Dark mode">
    <DarkModeInput />
  </SettingItem>
);
