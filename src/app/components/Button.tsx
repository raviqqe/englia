import { ReactNode } from "react";
import styles from "./Button.module.scss";

interface IProps {
  icon?: ReactNode;
  children: ReactNode;
  onClick: () => void;
}

export const Button = ({ icon, children, onClick }: IProps): JSX.Element => (
  <button className={styles.button} onClick={onClick}>
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
