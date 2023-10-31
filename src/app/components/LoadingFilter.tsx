import { type ReactNode } from "react";
import styles from "./Loading.module.scss";

interface Props {
  children: ReactNode;
}

export const LoadingFilter = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
LoadingFilter.displayName = "LoadingFilter";
