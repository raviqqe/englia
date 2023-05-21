"use client";

import classNames from "classnames/bind";
import { CSSProperties, type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Toaster } from "@/app/components/client";
import { useFake, useSettings } from "@/app/hooks";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = ({ children }: Props): JSX.Element => {
  const { loading, subscribed, theme } = useSettings();
  const fake = useFake();

  return (
    <div
      className={classes("container", theme)}
      style={{ "--ad": !subscribed || loading.subscribed } as CSSProperties}
    >
      <div className={classes("content", { fake })}>{children}</div>
      <Toaster />
    </div>
  );
};
