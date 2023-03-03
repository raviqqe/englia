import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Footer.module.scss.js";

interface IProps {
  className?: string;
  children: ReactNode;
}

export const Footer = ({ className, children }: IProps): JSX.Element => (
  <div className={classNames(styles.container, className)}>{children}</div>
);
