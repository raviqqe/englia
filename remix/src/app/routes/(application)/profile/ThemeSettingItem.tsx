import { SettingItem } from "./SettingItem.jsx";
import { ThemeInput } from "./ThemeInput.jsx";

export const ThemeSettingItem = (): JSX.Element => (
  <SettingItem title="Theme">
    <ThemeInput />
  </SettingItem>
);
