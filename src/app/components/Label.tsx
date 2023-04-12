import { type ReactNode } from "react";
import styles from "./Label.module.scss";

interface Props {
  htmlFor: string;
  children: ReactNode;
}

export const Label = ({ htmlFor, children }: Props): JSX.Element => (
  <label className={styles.container} htmlFor={htmlFor}>
    {children}
  </label>
);
