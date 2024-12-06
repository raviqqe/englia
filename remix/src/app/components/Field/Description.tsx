import { type JSX, type ReactNode } from "react";
import styles from "./Description.module.css";

interface Props {
  children: ReactNode;
}

export const Description = ({ children }: Props): JSX.Element => (
  <p className={styles.container}>{children}</p>
);
