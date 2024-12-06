import "@fontsource-variable/roboto-slab";
import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./Title.module.css";

interface Props {
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
}

export const Title = ({ badge, children, className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <h1 className={styles.title}>{children}</h1>
    {badge}
  </div>
);
