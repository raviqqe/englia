"use client";

import { z } from "zod";
import styles from "./ThemeInput.module.scss";
import { useSettings } from "@/app/hooks";

export const ThemeInput = (): JSX.Element => {
  const { theme, setTheme } = useSettings();

  return (
    <select
      aria-label="Theme"
      className={styles.select}
      onChange={(event) =>
        setTheme(
          z
            .union([z.boolean(), z.null()])
            .parse(JSON.parse(event.currentTarget.value))
        )
      }
      value={JSON.stringify(theme)}
    >
      <option value="">System</option>
      <option value="light">Light ☼</option>
      <option value="dark">Dark ☾</option>
    </select>
  );
};
