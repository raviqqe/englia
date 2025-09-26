"use client";

import classNames from "classnames/bind.js";
import type { JSX, ReactNode } from "react";
import { Toaster } from "~/app/components/client/Toaster.js";
import { useFake } from "~/app/hooks/fake.js";
import { useSettings } from "~/app/hooks/settings.js";
import styles from "./ApplicationContainer.module.scss";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
}

export const ApplicationContainer = ({
  children,
  className,
}: Props): JSX.Element => {
  const { theme } = useSettings();
  const fake = useFake();

  return (
    <div className={classes("root", className, theme)}>
      <div className={classes("content", { fake })}>{children}</div>
      <Toaster />
    </div>
  );
};
