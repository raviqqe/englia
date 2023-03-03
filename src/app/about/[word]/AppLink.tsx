import Link from "next/link";
import styles from "./AppLink.module.scss.js";

export const AppLink = (): JSX.Element => (
  <Link className={styles.link} href="/">
    Go to app
  </Link>
);
