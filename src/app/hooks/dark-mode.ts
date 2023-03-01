import { useEffect, useState } from "react";
import { useLocalStorage } from "react-use";

export const useDarkMode = (): [
  boolean | null,
  (on: boolean | null) => void
] => {
  const [darkMode, setDarkMode] = useState<boolean | null>(null);
  const [persistedDarkMode = null, setPersistedDarkMode] = useLocalStorage<
    boolean | null
  >("dark-mode");

  // Delay setting a dark mode value for SSR.
  useEffect(() => {
    setDarkMode(persistedDarkMode);
  }, [persistedDarkMode]);

  return [darkMode, setPersistedDarkMode];
};
