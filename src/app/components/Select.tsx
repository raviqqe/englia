import { ReactNode } from "react";
import styles from "./Select.module.scss";

interface Props {
  id: string;
  children: ReactNode;
}

export const Select = ({ id, children }: Props): JSX.Element => (
  <select className={styles.container} id={id} name={id}>
    {children}
  </select>
);
