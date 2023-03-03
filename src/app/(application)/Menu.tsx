import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { FaCog, FaHistory, FaList, FaSearch } from "react-icons/fa/index.js";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem.js";
import { ApplicationName } from "@/app/components/index.js";

const Link = defaultImport(defaultLink);

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <Link className={styles.title} href="/about">
      <ApplicationName />
    </Link>
    <div className={styles.menuItems}>
      <MenuItem href="/search" icon={<FaSearch />} name="Search" />
      <MenuItem href="/history" icon={<FaHistory />} name="History" />
      <MenuItem href="/lists" icon={<FaList />} name="Lists" />
      <MenuItem href="/settings" icon={<FaCog />} name="Settings" />
    </div>
  </nav>
);
