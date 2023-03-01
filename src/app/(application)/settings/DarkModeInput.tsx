"use client";

import { z } from "zod";
import styles from "./DarkModeInput.module.scss";
import { useSettings } from "@/app/hooks";

export const DarkModeInput = (): JSX.Element => {
  const { darkMode, setDarkMode } = useSettings();

  return (
    <select
      aria-label="Theme"
      className={styles.select}
      onChange={(event) =>
        setDarkMode(
          z
            .union([z.boolean(), z.null()])
            .parse(JSON.parse(event.currentTarget.value))
        )
      }
      value={JSON.stringify(darkMode)}
    >
      <option value="null">System</option>
      <option value="false">Light ☼</option>
      <option value="true">Dark ☾</option>
    </select>
  );
};
