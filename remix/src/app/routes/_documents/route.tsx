import { Outlet } from "@remix-run/react";
import styles from "./route.module.css";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Outlet />
  </div>
);
