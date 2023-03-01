"use client";

import { useSettings } from "@/app/hooks";
import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";

const classes = classNames.bind(styles);

export const ApplicationContainer = ({
  children,
}: {
  children: ReactNode;
}): JSX.Element => {
  const { darkMode } = useSettings();

  return (
    <div className={classes("container", { dark: darkMode })}>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
