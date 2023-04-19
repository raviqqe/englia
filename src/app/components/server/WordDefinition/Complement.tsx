import { type ReactNode } from "react";
import styles from "./Complement.module.scss";

interface Props {
  title: ReactNode;
  children: ReactNode;
}

export const Complement = ({ title, children }: Props): JSX.Element => (
  <div className={styles.container}>
    <h3 className={styles.title}>{title}</h3>
    {children}
  </div>
);
