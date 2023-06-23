import { type ReactNode } from "react";
import styles from "./FlatCard.module.scss";

interface Props {
  title: string;
  children: ReactNode;
}

export const FlatCard = ({ title, children }: Props): JSX.Element => (
  <div className={styles.container}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </div>
);
