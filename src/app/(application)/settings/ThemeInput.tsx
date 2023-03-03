"use client";

import { z } from "zod";
import styles from "./ThemeInput.module.scss";
import { useSettings } from "@/app/hooks/index.js";

export const ThemeInput = (): JSX.Element => {
  const { theme, setTheme } = useSettings();

  return (
    <select
      aria-label="Theme"
      className={styles.select}
      onChange={(event) =>
        setTheme(
          z
            .union([z.literal("light"), z.literal("dark"), z.literal("")])
            .parse(event.currentTarget.value) || null
        )
      }
      value={theme ?? ""}
    >
      <option value="">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
};
