"use client";

import classNames from "classnames/bind";
import { memo, type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss.js";
import { Toaster } from "@/app/components/client.js";
import { useFake, useSettings } from "@/app/hooks.js";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = memo(({ children }: Props): JSX.Element => {
  const { theme } = useSettings();
  const fake = useFake();

  return (
    <div className={classes("container", theme)}>
      <div className={classes("content", { fake })}>{children}</div>
      <Toaster />
    </div>
  );
});
ApplicationContainer.displayName = "ApplicationContainer";
