import { ReactNode } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>
    <Menu />
    {children}
  </div>
);
