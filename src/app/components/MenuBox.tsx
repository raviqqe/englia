import { type ReactNode } from "react";
import styles from "./MenuBox.module.scss";

interface IProps {
  children: ReactNode;
  onMouseLeave?: () => void;
}

export const MenuBox = ({ children, onMouseLeave }: IProps): JSX.Element => (
  <div
    className={styles.container}
    onMouseLeave={onMouseLeave}
    role="menu"
    tabIndex={0}
  >
    {children}
  </div>
);
