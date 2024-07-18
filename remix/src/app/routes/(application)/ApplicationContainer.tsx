"use client";

import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import { useFake } from "@/app/hooks/fake.js";
import { useSettings } from "@/app/hooks/settings.jsx";
import styles from "./ApplicationContainer.module.css";
import { Toaster } from "@/app/components/client/Toaster.jsx";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = ({ children }: Props): JSX.Element => {
  const { theme } = useSettings();
  const fake = useFake();

  return (
    <div className={classes("container", theme)}>
      <div className={classes("content", { fake })}>{children}</div>
      <Toaster />
    </div>
  );
};
