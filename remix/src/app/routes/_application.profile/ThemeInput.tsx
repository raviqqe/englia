import type { JSX } from "react";
import { literal, parse, union } from "valibot";
import { useSettings } from "~/app/hooks/settings.js";
import styles from "./ThemeInput.module.css";

export const ThemeInput = (): JSX.Element => {
  const { setTheme, theme } = useSettings();

  return (
    <select
      aria-label="Theme"
      className={styles.select}
      onChange={(event) =>
        setTheme(
          parse(
            union([literal("light"), literal("dark"), literal("")]),
            event.currentTarget.value,
          ) || null,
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
