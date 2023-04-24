import { type ReactNode } from "react";
import styles from "./Description.module.scss.js";

interface Props {
  children: ReactNode;
}

export const Description = ({ children }: Props): JSX.Element => (
  <p className={styles.container}>{children}</p>
);
