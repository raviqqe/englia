import { ReactNode } from "react";
import styles from "./WordPill.module.scss";

interface IProps {
  children?: ReactNode;
  onClick: () => void;
}

export const Pill = ({ children, onClick }: IProps): JSX.Element => (
  <li>
    <button className={styles.container} onClick={onClick}>
      {children}
    </button>
  </li>
);
