"use client";

import classNames from "classnames/bind";
import { ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { useSettings } from "@/app/hooks";

const classes = classNames.bind(styles);

export const ApplicationContainer = ({
  children,
}: {
  children: ReactNode;
}): JSX.Element => {
  const { theme } = useSettings();

  return (
    <div className={classes("container", theme)}>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
