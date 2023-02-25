import { ReactNode } from "react";
import styles from "./Menu.module.scss";

interface IProps {
  children: ReactNode;
}

export const MenuBox = ({ children }: IProps): JSX.Element => {
  return <div className={styles.container}>{children}</div>;
};
