import { type ReactNode } from "react";
import styles from "./Label.module.scss";

interface Props {
  id: string;
  children: ReactNode;
}

export const Label = ({ id, children }: Props): JSX.Element => (
  <label className={styles.container} htmlFor={id}>
    {children}
  </label>
);
