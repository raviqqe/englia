import { type ReactNode } from "react";
import styles from "./layout.module.scss.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>{children}</main>
);
