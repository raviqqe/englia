import { type ReactNode } from "react";
import styles from "./AiExampleList.module.scss";
import { AiIcon } from "./icons";

interface Props {
  children: ReactNode;
}

export const Ai = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.icon}>
      <AiIcon />
    </div>
    {children}
  </div>
);
