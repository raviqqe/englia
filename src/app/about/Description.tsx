import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Description.module.scss.js";

interface Props {
  className?: string;
  children: ReactNode;
}

export const Description = ({ className, children }: Props): JSX.Element => (
  <p className={classNames(styles.container, className)}>{children}</p>
);
