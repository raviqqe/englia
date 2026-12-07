import type { JSX } from "react";
import { SettingItem } from "./SettingItem.js";
import { ThemeInput } from "./ThemeInput.js";

export const ThemeSettingItem = (): JSX.Element => (
  <SettingItem title="Theme">
    <ThemeInput />
  </SettingItem>
);
