"use client";

import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Toaster } from "@/app/components/client";
import { useSettings } from "@/app/hooks";

const classes = classNames.bind(styles);

interface IProps {
  children: ReactNode;
}

export const ApplicationContainer = ({ children }: IProps): JSX.Element => {
  const { theme } = useSettings();

  return (
    <div className={classes("container", theme)}>
      <div className={styles.content}>{children}</div>
      <Toaster />
    </div>
  );
};
