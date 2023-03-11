import { ReactNode } from "react";
import styles from "./BreadcrumbList.module.scss";

interface IProps {
  children: ReactNode;
}

export const BreadcrumbList = ({ children }: IProps): JSX.Element => (
  <span className={styles.container}>{children}</span>
);
