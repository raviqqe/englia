"use client";

import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Toaster } from "@/app/components/client/Toaster.jsx";
import { useSettings } from "../hooks/settings.jsx";
import { useFake } from "../hooks/fake.js";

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
