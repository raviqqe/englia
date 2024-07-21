import classNames from "classnames";
import { type CSSProperties, type ReactNode } from "react";
import styles from "./DefinitionComplement.module.scss";

interface Props {
  className?: string;
  style?: CSSProperties;
  title: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
}

export const DefinitionComplement = ({
  className,
  style,
  title,
  badge,
  children,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)} style={style}>
    <div className={styles.titleContainer}>
      <h3 className={styles.title}>{title}</h3>
      {badge}
    </div>
    {children}
  </div>
);
