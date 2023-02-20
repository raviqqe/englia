import { useEffect } from "react";
import { useLocalStorage, useMedia } from "react-use";

const darkModeClass = "dark";

export const useDarkMode = (): [boolean, (on: boolean) => void] => {
  const [darkMode, setDarkMode] = useLocalStorage<boolean | null>(
    "dark-mode",
    null
  );
  const prefersDarkMode = useMedia("(prefers-color-scheme: dark)");

  useEffect(() => {
    if (typeof darkMode !== "boolean") {
      setDarkMode(prefersDarkMode);
      return;
    } else if (darkMode) {
      document.documentElement.classList.add(darkModeClass);
    } else {
      document.documentElement.classList.remove(darkModeClass);
    }
  }, [darkMode, prefersDarkMode]);

  return [darkMode ?? false, setDarkMode];
};
