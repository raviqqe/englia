import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./ColorText.module.scss";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  color: "red" | "green" | "blue";
}

export const ColorText = ({ children, color }: Props): JSX.Element => (
  <span className={classes("container", color)}>{children}</span>
);
