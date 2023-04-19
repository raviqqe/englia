import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./DefinitionComplement.module.scss";

interface Props {
  className?: string;
  title: ReactNode;
  children: ReactNode;
}

export const DefinitionComplement = ({
  className,
  title,
  children,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <h3 className={styles.title}>{title}</h3>
    {children}
  </div>
);
