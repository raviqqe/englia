import classNames from "classnames";
import { type CSSProperties, type JSX, type ReactNode } from "react";
import styles from "./DefinitionComplement.module.css";

interface Props {
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  title: ReactNode;
}

export const DefinitionComplement = ({
  badge,
  children,
  className,
  style,
  title,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)} style={style}>
    <div className={styles.titleContainer}>
      <h3 className={styles.title}>{title}</h3>
      {badge}
    </div>
    {children}
  </div>
);
