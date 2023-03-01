import { ReactNode } from "react";
import styles from "./Pill.module.scss";

interface IProps {
  children?: ReactNode;
  onClick: () => void;
}

export const Pill = ({ children, onClick }: IProps): JSX.Element => (
  <button className={styles.container} onClick={onClick}>
    {children}
  </button>
);
