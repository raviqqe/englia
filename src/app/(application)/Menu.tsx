import classNames from "classnames/bind";
import { FaCog, FaHistory, FaSearch } from "react-icons/fa";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";

const classes = classNames.bind(styles);

interface IProps {
  vertical?: boolean;
}

export const Menu = ({ vertical }: IProps): JSX.Element => (
  <nav className={classes("container", { vertical })}>
    <MenuItem icon={<FaSearch />} name="Search" href="/search" />
    <MenuItem icon={<FaHistory />} name="History" href="/history" />
    <MenuItem icon={<FaCog />} name="Settings" href="/settings" />
  </nav>
);
