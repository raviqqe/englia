import type { JSX } from "react";
import { Outlet } from "react-router";
import styles from "./route.module.scss";

export default (): JSX.Element => (
  <main className={styles.root}>
    <Outlet />
  </main>
);
