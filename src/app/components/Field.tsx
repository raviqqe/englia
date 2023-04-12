import { type ReactNode } from "react";
import styles from "./Field.module.scss";

interface Props {
  label: ReactNode;
  children: ReactNode;
}

export const Field = ({ label, children }: Props): JSX.Element => (
  <div className={styles.container}>
    {label}
    {children}
  </div>
);
