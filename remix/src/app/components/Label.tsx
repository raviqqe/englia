import { type JSX, type ReactNode } from "react";
import styles from "./Label.module.css";

interface Props {
  children: ReactNode;
  htmlFor: string;
}

export const Label = ({ children, htmlFor }: Props): JSX.Element => (
  <label className={styles.container} htmlFor={htmlFor}>
    {children}
  </label>
);
