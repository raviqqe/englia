import { useLocalStorage } from "@mantine/hooks";
import { startTransition, useEffect, useState } from "react";

export type Theme = "dark" | "light";

export const useTheme = (): [Theme | null, (theme: Theme | null) => void] => {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [persistedTheme = null, setPersistedTheme] =
    useLocalStorage<Theme | null>({ key: "theme" });

  // Delay setting a theme for SSR.
  useEffect(() => {
    startTransition(() => setTheme(persistedTheme));
  }, [persistedTheme]);

  return [theme, setPersistedTheme];
};
