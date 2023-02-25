import { ReactNode } from "react";
import styles from "./CircleButton.module.scss";

interface IProps {
  children: ReactNode;
  onClick: () => void;
}

export const CircleButton = ({ children, onClick }: IProps): JSX.Element => (
  <button className={styles.button} onClick={onClick}>
    {children}
  </button>
);
