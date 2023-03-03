import { type ReactNode } from "react";
import styles from "./CircleButton.module.scss";

interface IProps {
  children: ReactNode;
  label: string;
  onClick: () => void;
}

export const CircleButton = ({
  children,
  label,
  onClick,
}: IProps): JSX.Element => (
  <button aria-label={label} className={styles.button} onClick={onClick}>
    {children}
  </button>
);
