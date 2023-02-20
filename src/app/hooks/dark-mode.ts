import { useEffect, useState } from "react";
import { useLocalStorage, useMedia } from "react-use";

export const useDarkMode = (): [boolean, (on: boolean) => void] => {
  const [darkMode, setDarkMode] = useState<boolean | null>(null);
  const [persistedDarkMode, setPersistedDarkMode] = useLocalStorage<
    boolean | null
  >("dark-mode", null);
  const prefersDark = useMedia("(prefers-color-scheme: dark)", false);

  useEffect(() => {
    setDarkMode(persistedDarkMode ?? darkMode ?? prefersDark);
  }, [darkMode, persistedDarkMode, prefersDark]);

  return [darkMode ?? false, setPersistedDarkMode];
};
