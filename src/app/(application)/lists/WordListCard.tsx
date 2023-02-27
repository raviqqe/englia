import { ReactNode } from "react";
import styles from "./WordListCard.module.scss";

interface IProps {
  children: ReactNode;
}

export const WordListCard = ({ children }: IProps): JSX.Element => {
  return <div className={styles.container}>{children}</div>;
};
