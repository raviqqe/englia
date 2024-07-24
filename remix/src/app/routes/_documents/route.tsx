import styles from "./route.module.scss";
import { Outlet } from "@remix-run/react";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Outlet />
  </div>
);
