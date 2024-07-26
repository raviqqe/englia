import "@fontsource-variable/roboto-slab";
import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Title.module.css";

interface Props {
  className?: string;
  badge?: ReactNode;
  children: ReactNode;
}

export const Title = ({ className, badge, children }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <h1 className={styles.title}>{children}</h1>
    {badge}
  </div>
);
