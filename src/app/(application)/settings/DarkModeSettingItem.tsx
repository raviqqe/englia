import { DarkModeButton } from "./DarkModeButton";
import { SettingItem } from "./SettingItem";

export const DarkModeSettingItem = (): JSX.Element => (
  <SettingItem title="Dark mode">
    <DarkModeButton />
  </SettingItem>
);
