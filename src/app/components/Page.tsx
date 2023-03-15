import { type ReactNode } from "react";
import styles from "./Page.module.scss";

interface IProps {
  children: ReactNode;
}

export const Page = ({ children }: IProps): JSX.Element => (
  <main className={styles.container}>{children}</main>
);
