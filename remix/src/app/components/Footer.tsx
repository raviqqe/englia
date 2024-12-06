import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./Footer.module.css";

interface Props {
  children: ReactNode;
  className?: string;
}

export const Footer = ({ children, className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>{children}</div>
);
