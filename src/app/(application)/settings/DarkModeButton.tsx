"use client";

import { useSettings } from "@/app/hooks";

export const DarkModeButton = (): JSX.Element => {
  const { darkMode, setDarkMode } = useSettings();

  return (
    <select
      value={JSON.stringify(darkMode)}
      onChange={(event) => setDarkMode(JSON.parse(event.currentTarget.value))}
    >
      <option value="null">System</option>
      <option value="false">Light</option>
      <option value="true">Dark</option>
    </select>
  );
};
