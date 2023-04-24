"use client";

import classNames from "classnames/bind";
import { memo, type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Memo } from "@/app/components";
import { Toaster } from "@/app/components/client";
import { useFake, useSettings } from "@/app/hooks";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = memo(({ children }: Props): JSX.Element => {
  const { theme } = useSettings();
  const fake = useFake();

  return (
    <div className={classes("container", theme)}>
      <div className={classes("content", { fake })}>
        <Memo>{children}</Memo>
      </div>
      <Toaster />
    </div>
  );
});
ApplicationContainer.displayName = "ApplicationContainer";
