import Link from "next/link";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import { ApplicationName } from "../components/ApplicationName";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <Link className={styles.title} href="/about">
      <ApplicationName />
    </Link>
    <div className={styles.menuItems}>
      <MenuItem href="/search" icon={<FaSearch />} name="Search" />
      <MenuItem href="/history" icon={<FaHistory />} name="History" />
      <MenuItem href="/settings" icon={<FaCog />} name="Settings" />
    </div>
  </nav>
);
