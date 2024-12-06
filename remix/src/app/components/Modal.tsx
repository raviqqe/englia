import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./Modal.module.css";

const classes = classNames.bind(styles);

interface Props {
  center?: boolean;
  children: ReactNode;
}

export const Modal = ({ center, children }: Props): JSX.Element => (
  <div className={classes("container", { center })}>{children}</div>
);
