import { useEffect, useState } from "react";
import { useLocalStorage } from "react-use";

export const useDarkMode = (): [
  boolean | null,
  (on: boolean | null) => void
] => {
  const [darkMode, setDarkMode] = useState<boolean | null>(null);
  const [persistedDarkMode, setPersistedDarkMode] = useLocalStorage<
    boolean | null
  >("dark-mode", null);

  useEffect(() => {
    setDarkMode(persistedDarkMode ?? darkMode);
  }, [darkMode, persistedDarkMode]);

  return [darkMode, setPersistedDarkMode];
};
