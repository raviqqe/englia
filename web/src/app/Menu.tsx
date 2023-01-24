import Link from "next/link";
import styles from "./Menu.module.scss";

export const Menu = () => (
  <div className={styles.container}>
    <Link className={styles.link} href="/search">
      Search
    </Link>
    <Link className={styles.link} href="/history">
      History
    </Link>
  </div>
);
