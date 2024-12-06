import { type JSX, type ReactNode } from "react";
import styles from "./MenuBox.module.css";

interface Props {
  children: ReactNode;
  onMouseLeave?: () => void;
}

export const MenuBox = ({ children, onMouseLeave }: Props): JSX.Element => (
  <div
    className={styles.container}
    onMouseLeave={onMouseLeave}
    role="menu"
    tabIndex={0}
  >
    {children}
  </div>
);
