import { ReactNode } from "react";
import styles from "./Page.module.scss";

interface IProps {
  children: ReactNode;
  sideBar?: ReactNode;
}

export const Page = ({ sideBar, children }: IProps): JSX.Element => (
  <div className={styles.container}>
    <main className={styles.main}>{children}</main>
    <aside className={styles.sideBar}>{sideBar}</aside>
  </div>
);
