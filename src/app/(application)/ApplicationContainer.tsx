"use client";

import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Toaster } from "@/app/components/client";
import { useFake, useSettings } from "@/app/hooks";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = ({ children }: Props): JSX.Element => {
  const { theme } = useSettings();
  const fake = useFake();

  console.log({ fake });
  console.log({ className: classes("content", { fake }) });

  return (
    <div className={classes("container", theme)}>
      <div className={classes("content", { fake })}>{children}</div>
      <Toaster />
    </div>
  );
};
