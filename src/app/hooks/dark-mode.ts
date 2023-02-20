import { useEffect } from "react";
import { useLocalStorage, useMedia } from "react-use";

export const useDarkMode = (): [boolean, (on: boolean) => void] => {
  const [darkMode, setDarkMode] = useLocalStorage<boolean | null>(
    "dark-mode",
    null
  );
  const prefersDarkMode = useMedia("(prefers-color-scheme: dark)", false);

  useEffect(() => {
    if (typeof darkMode !== "boolean") {
      setDarkMode(prefersDarkMode);
    }
  }, [darkMode, prefersDarkMode]);

  return [darkMode ?? false, setDarkMode];
};
