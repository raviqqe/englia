import Link from "next/link";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <Link aria-label="Search" className={styles.link} href="/search">
      <FaSearch />
    </Link>
    <Link aria-label="Search history" className={styles.link} href="/history">
      <FaHistory />
    </Link>
    <Link aria-label="Settings" className={styles.link} href="/settings">
      <FaCog />
    </Link>
  </nav>
);
