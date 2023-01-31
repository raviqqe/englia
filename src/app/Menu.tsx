import Link from "next/link";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";

export const Menu = (): JSX.Element => (
  <div className={styles.container}>
    <Link className={styles.link} href="/search">
      <FaSearch />
    </Link>
    <Link className={styles.link} href="/history">
      <FaHistory />
    </Link>
    <Link className={styles.link} href="/settings">
      <FaCog />
    </Link>
  </div>
);
