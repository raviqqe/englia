import type { JSX, ReactNode } from "react";
import styles from "./WordDefinitionPreviewList.module.css";

interface Props {
  children: ReactNode;
}

export const WordDefinitionPreviewList = ({ children }: Props): JSX.Element => (
  <ol className={styles.root}>{children}</ol>
);
