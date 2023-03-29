import classNames from "classnames/bind";
import { Cardo } from "next/font/google";
import Link from "next/link";
import { FaHistory, FaList, FaSearch, FaUser } from "react-icons/fa";
import { IoMdFlash } from "react-icons/io";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";
import { ApplicationName } from "@/app/components";
import configuration from "@/configuration.json";

const classes = classNames.bind(styles);
const subtitleFont = Cardo({ subsets: ["latin"], weight: "400" });

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <div className={classes("titleContainer", subtitleFont.className)}>
      <Link className={styles.title} href="/about" prefetch={false}>
        <ApplicationName />
      </Link>
      <p className={styles.subtitle}>{configuration.subtitle}</p>
    </div>
    <div className={styles.sections}>
      <div className={classes("section", "main")}>
        <MenuItem href="/definition" icon={<FaSearch />} name="Definitions" />
        <MenuItem href="/history" icon={<FaHistory />} name="History" />
        <MenuItem href="/list" icon={<FaList />} name="Lists" />
        <MenuItem href="/flashcard" icon={<IoMdFlash />} name="Flashcards" />
      </div>
      <div className={classes("section", "sub")}>
        <MenuItem href="/profile" icon={<FaUser />} name="Profile" />
      </div>
    </div>
  </nav>
);
