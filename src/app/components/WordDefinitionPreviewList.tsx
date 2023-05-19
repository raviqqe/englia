import { type ReactNode } from "react";
import styles from "./WordDefinitionPreviewList.module.scss";

interface Props {
  children: ReactNode;
}

export const WordDefinitionPreviewList = ({ children }: Props): JSX.Element => (
  <ol className={styles.container}>{children}</ol>
);
