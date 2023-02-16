import { ReactNode } from "react";
import styles from "./Feature.module.scss";

interface IProps {
  title: ReactNode;
  image: ReactNode;
  children: ReactNode;
}

export const Feature = ({ title, image, children }: IProps): JSX.Element => (
  <li className={styles.container}>
    <div className={styles.image}>{image}</div>
    <h3 className={styles.title}>{title}</h3>
    <p className={styles.description}>{children}</p>
  </li>
);
