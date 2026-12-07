import type { JSX, ReactNode } from "react";
import styles from "./IconButton.module.css";

interface Props {
  children: ReactNode;
  label: string;
  onClick: () => void;
}

export const IconButton = ({
  children,
  label,
  onClick,
}: Props): JSX.Element => (
  <button
    aria-label={label}
    className={styles.button}
    onClick={onClick}
    title={label}
    type="button"
  >
    {children}
  </button>
);
