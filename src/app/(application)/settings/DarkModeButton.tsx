"use client";

import { MdOutlineLightMode, MdOutlineNightlight } from "react-icons/md";
import { useSettings } from "@/app/hooks";

export const DarkModeButton = (): JSX.Element => {
  const { darkMode, setDarkMode } = useSettings();

  return (
    <select onChange={() => setDarkMode(!darkMode)}>
      <option>System</option>
      <option>
        <MdOutlineLightMode /> Light
      </option>
      <option>
        <MdOutlineNightlight /> Dark
      </option>
    </select>
  );
};
