import Link from "next/link";
import { FaCog, FaHistory, FaList, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";
import { ApplicationName } from "@/app/components";

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <Link className={styles.title} href="/about" prefetch={false}>
      <ApplicationName />
    </Link>
    <div className={styles.menuItems}>
      <MenuItem href="/definition" icon={<FaSearch />} name="Definitions" />
      <MenuItem href="/history" icon={<FaHistory />} name="History" />
      <MenuItem href="/list" icon={<FaList />} name="Lists" />
      <MenuItem href="/settings" icon={<FaCog />} name="Settings" />
    </div>
  </nav>
);
