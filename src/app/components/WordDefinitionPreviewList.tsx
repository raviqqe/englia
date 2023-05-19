import { ReactNode } from "react";
import styles from "./WordDefinitionPreviewList.module.scss";

interface Props {
  children: ReactNode;
}

export const WordDefinitionPreviewList = ({ children }: Props) => (
  <ol className={styles.container}>{children}</ol>
);
