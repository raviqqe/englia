"use client";

import { MdOutlineLightMode, MdOutlineNightlight } from "react-icons/md";
import { Button } from "@/app/components";
import { useSettings } from "@/app/hooks";

export const DarkModeButton = (): JSX.Element => {
  const { darkMode, setDarkMode } = useSettings();

  return (
    <Button
      icon={darkMode ? <MdOutlineLightMode /> : <MdOutlineNightlight />}
      onClick={() => setDarkMode(!darkMode)}
      theme="secondary"
    >
      {darkMode ? "Light" : "Dark"}
    </Button>
  );
};
