import { type ReactNode } from "react";
import styles from "./WordPill.module.scss";

interface IProps {
  word: string;
  icon: ReactNode;
  onClick: () => void;
}

export const WordPill = ({ word, icon, onClick }: IProps): JSX.Element => (
  <li>
    <button className={styles.container} onClick={onClick}>
      {word}
      {icon}
    </button>
  </li>
);
