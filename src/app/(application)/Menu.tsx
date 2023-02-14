import classNames from "classnames/bind";
import Link from "next/link";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  vertical?: boolean;
}

export const Menu = ({ vertical }: IProps): JSX.Element => (
  <nav className={classes("container", { vertical })}>
    <Link aria-label="Search" className={styles.link} href="/search">
      <FaSearch /> {vertical && "Search"}
    </Link>
    <Link aria-label="Search history" className={styles.link} href="/history">
      <FaHistory /> {vertical && "History"}
    </Link>
    <Link aria-label="Settings" className={styles.link} href="/settings">
      <FaCog /> {vertical && "Settings"}
    </Link>
  </nav>
);
