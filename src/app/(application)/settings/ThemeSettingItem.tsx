import { ThemeInput } from "./ThemeInput";
import { SettingItem } from "./SettingItem";

export const ThemeSettingItem = (): JSX.Element => (
  <SettingItem title="Dark mode">
    <ThemeInput />
  </SettingItem>
);
