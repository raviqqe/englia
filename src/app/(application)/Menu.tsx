import { Teko } from "@next/font/google";
import classNames from "classnames";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";
import configuration from "@/configuration.json";
import Link from "next/link";

const titleFont = Teko({ subsets: ["latin"], weight: "300" });

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <Link
      className={classNames(styles.title, titleFont.className)}
      href="/about"
    >
      {configuration.name}
    </Link>
    <div className={styles.menuItems}>
      <MenuItem href="/search" icon={<FaSearch />} name="Search" />
      <MenuItem href="/history" icon={<FaHistory />} name="History" />
      <MenuItem href="/settings" icon={<FaCog />} name="Settings" />
    </div>
  </nav>
);
