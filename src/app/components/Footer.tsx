import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Footer.module.scss.js";

interface Props {
  className?: string;
  children: ReactNode;
}

export const Footer = ({ className, children }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>{children}</div>
);
