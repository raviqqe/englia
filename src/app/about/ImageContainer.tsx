"use client";

import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./ImageContainer.module.scss";
import { useVisible } from "@/app/hooks/visible.js";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ImageContainer = ({ children }: Props): JSX.Element => {
  const { ref, visible } = useVisible();

  return (
    <div className={classes("container", { visible })} ref={ref}>
      {children}
    </div>
  );
};
