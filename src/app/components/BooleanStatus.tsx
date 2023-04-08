import { ReactNode } from "react";
import styles from "./BooelanStatus.module.scss";

interface Props {
  icon: ReactNode;
  children: ReactNode;
}

export const BooleanStatus = ({ icon, children }: Props): JSX.Element => (
  <div className={styles.container}>
    {icon}
    {children}
  </div>
);
