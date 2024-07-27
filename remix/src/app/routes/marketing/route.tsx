import { Outlet } from "@remix-run/react";
import styles from "./route.module.scss";

export default (): JSX.Element => (
  <main className={styles.container}>
    {" "}
    <Outlet />
  </main>
);
