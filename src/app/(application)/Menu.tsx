import classNames from "classnames/bind";
import Link from "next/link";
import { FaHistory, FaList, FaSearch, FaUser } from "react-icons/fa";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";
import { ApplicationName } from "@/app/components";
import { RiLightbulbFlashLine } from "react-icons/ri";

const classes = classNames.bind(styles);

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <Link className={styles.title} href="/about" prefetch={false}>
      <ApplicationName />
    </Link>
    <div className={styles.sections}>
      <div className={classes("section", "main")}>
        <MenuItem href="/definition" icon={<FaSearch />} name="Definitions" />
        <MenuItem href="/history" icon={<FaHistory />} name="History" />
        <MenuItem href="/list" icon={<FaList />} name="Lists" />
        <MenuItem
          href="/flashcard"
          icon={<RiLightbulbFlashLine />}
          name="Flashcards"
        />
      </div>
      <div className={classes("section", "sub")}>
        <MenuItem href="/profile" icon={<FaUser />} name="Profile" />
      </div>
    </div>
  </nav>
);
