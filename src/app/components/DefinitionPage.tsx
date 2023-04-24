import { type ReactNode } from "react";
import styles from "./DefinitionPage.module.scss.js";

interface Props {
  children: ReactNode;
}

export const DefinitionPage = ({ children }: Props): JSX.Element => (
  <main className={styles.container}>{children}</main>
);
