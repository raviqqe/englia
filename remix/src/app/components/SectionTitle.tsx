import { type JSX, type ReactNode } from "react";
import styles from "./SectionTitle.module.css";

interface Props {
  children: ReactNode;
}

export const SectionTitle = ({ children }: Props): JSX.Element => (
  <h2 className={styles.container}>{children}</h2>
);
