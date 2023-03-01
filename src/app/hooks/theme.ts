import { useEffect, useState } from "react";
import { useLocalStorage } from "react-use";

export const useTheme = (): [boolean | null, (on: boolean | null) => void] => {
  const [theme, setTheme] = useState<boolean | null>(null);
  const [persistedTheme = null, setPersistedTheme] = useLocalStorage<
    boolean | null
  >("theme");

  // Delay setting a theme for SSR.
  useEffect(() => {
    setTheme(persistedTheme);
  }, [persistedTheme]);

  return [theme, setPersistedTheme];
};
