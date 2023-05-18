import { type ReactNode } from "react";
import styles from "./SectionTitle.module.scss";

interface Props {
  children: ReactNode;
}

export const SectionTitle = ({ children }: Props): JSX.Element => (
  <h2 className={styles.container}>{children}</h2>
);
