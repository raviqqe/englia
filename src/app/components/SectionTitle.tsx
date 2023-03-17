import { type ReactNode } from "react";
import styles from "./SectionTitle.module.scss";

interface IProps {
  children: ReactNode;
}

export const SectionTitle = ({ children }: IProps): JSX.Element => (
  <h2 className={styles.container}>{children}</h2>
);
