import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./Description.module.scss";

interface Props {
  children: ReactNode;
  className?: string;
}

export const Description = ({ children, className }: Props): JSX.Element => (
  <p className={classNames(styles.container, className)}>{children}</p>
);
