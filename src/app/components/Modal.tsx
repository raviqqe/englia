import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./Modal.module.scss.js";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  center?: boolean;
}

export const Modal = ({ children, center }: Props): JSX.Element => (
  <div className={classes("container", { center })}>{children}</div>
);
