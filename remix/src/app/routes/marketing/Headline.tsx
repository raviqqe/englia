import { type ReactNode } from "react";
import styles from "./Headline.module.css";

interface Props {
  children: ReactNode;
}

export const Headline = ({ children }: Props): JSX.Element => (
  <h1 className={styles.container}>{children}</h1>
);
