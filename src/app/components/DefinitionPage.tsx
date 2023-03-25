import { type ReactNode } from "react";
import styles from "./DefinitionPage.module.scss";

interface Props {
  children: ReactNode;
}

export const DefinitionPage = ({ children }: Props): JSX.Element => (
  <main className={styles.container}>{children}</main>
);
