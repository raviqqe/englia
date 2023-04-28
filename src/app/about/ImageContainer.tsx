"use client";

import classNames from "classnames/bind";
import styles from "./ImageContainer.module.scss";
import { useVisible } from "@/app/hooks";
import { ReactNode } from "react";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ImageContainer = ({ children }: Props): JSX.Element => {
  const visible = useVisible();

  return <div className={classes("container", { visible })}>{children}</div>;
};
