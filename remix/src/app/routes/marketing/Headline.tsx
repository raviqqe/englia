import { type JSX, type ReactNode } from "react";
import styles from "./Headline.module.scss";

interface Props {
  children: ReactNode;
}

export const Headline = ({ children }: Props): JSX.Element => (
  <h1 className={styles.container}>{children}</h1>
);
