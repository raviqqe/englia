import { type ReactNode } from "react";
import styles from "./DefinitionPage.module.scss";

interface IProps {
  children: ReactNode;
}

export const DefinitionPage = ({ children }: IProps): JSX.Element => (
  <main className={styles.container}>{children}</main>
);
