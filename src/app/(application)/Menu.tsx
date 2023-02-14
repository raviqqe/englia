import { Teko } from "@next/font/google";
import classNames from "classnames";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";
import configuration from "@/configuration.json";

const titleFont = Teko({ weight: "300", subsets: ["latin"] });

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <div className={classNames(styles.title, titleFont.className)}>
      {configuration.name}
    </div>
    <div className={styles.menuItems}>
      <MenuItem href="/search" icon={<FaSearch />} name="Search" />
      <MenuItem href="/history" icon={<FaHistory />} name="History" />
      <MenuItem href="/settings" icon={<FaCog />} name="Settings" />
    </div>
  </nav>
);
