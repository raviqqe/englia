import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = ({ children }: Props): JSX.Element => (
  <div className={classes("container")}>
    <div className={classes("content")}>{children}</div>
  </div>
);
