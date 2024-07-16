"use client";

import { useEffect, useState } from "react";
import reactUse from "react-use";

const { useLocalStorage } = reactUse;

export type Theme = "light" | "dark";

export const useTheme = (): [Theme | null, (theme: Theme | null) => void] => {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [persistedTheme = null, setPersistedTheme] =
    useLocalStorage<Theme | null>("theme");

  // Delay setting a theme for SSR.
  useEffect(() => {
    setTheme(persistedTheme);
  }, [persistedTheme]);

  return [theme, setPersistedTheme];
};
