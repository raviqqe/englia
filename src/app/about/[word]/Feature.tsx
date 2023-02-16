import { ReactNode } from "react";
import styles from "./Feature.module.scss";

interface IProps {
  title: ReactNode;
  children: ReactNode;
}

export const Feature = ({ title, children }: IProps): JSX.Element => (
  <li className={styles.container}>
    <h3 className={styles.title}>{title}</h3>
    <p className={styles.description}>{children}</p>
  </li>
);
