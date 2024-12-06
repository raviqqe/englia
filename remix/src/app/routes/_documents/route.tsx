import { type JSX } from "react";
import { Outlet } from "react-router";
import styles from "./route.module.css";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Outlet />
  </div>
);
