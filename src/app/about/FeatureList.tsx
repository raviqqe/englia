import { type ReactNode } from "react";
import styles from "./FeatureList.module.scss.js";

interface Props {
  children: ReactNode;
}

export const FeatureList = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
