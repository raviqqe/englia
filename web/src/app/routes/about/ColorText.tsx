import classNames from "classnames/bind.js";
import type { JSX, ReactNode } from "react";
import styles from "./ColorText.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  color: "blue" | "green" | "red";
}

export const ColorText = ({ children, color }: Props): JSX.Element => (
  <span className={classes(color)}>{children}</span>
);
