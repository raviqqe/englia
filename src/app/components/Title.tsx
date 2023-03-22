import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Title.module.scss";

interface Props {
  className?: string;
  children: ReactNode;
}

export const Title = ({ className, children }: Props): JSX.Element => (
  <h1 className={classNames(styles.container, className)}>{children}</h1>
);
