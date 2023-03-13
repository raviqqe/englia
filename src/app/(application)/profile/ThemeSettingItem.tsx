import { SettingItem } from "./SettingItem";
import { ThemeInput } from "./ThemeInput";

export const ThemeSettingItem = (): JSX.Element => (
  <SettingItem title="Theme">
    <ThemeInput />
  </SettingItem>
);
