"use client";

import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./FeatureContainer.module.scss.js";
import { useVisible } from "@/app/hooks.js";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const FeatureContainer = ({ children }: Props): JSX.Element => {
  const { ref, visible } = useVisible(0.3);

  return (
    <li className={classes("container", { visible })} ref={ref}>
      {children}
    </li>
  );
};
