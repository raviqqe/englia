import classNames from "classnames/bind";
import { Roboto_Slab } from "next/font/google";
import Link from "next/link";
import { FaBoxes, FaHistory, FaList, FaSearch, FaUser } from "react-icons/fa";
import { IoMdFlash } from "react-icons/io";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem";
import { AiBadge, ApplicationName } from "@/app/components";
import configuration from "@/configuration.json";

const classes = classNames.bind(styles);
const subtitleFont = Roboto_Slab({ subsets: ["latin"] });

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
        <MenuItem
          href="/definition"
          icon={<FaSearch />}
          longName="Word Definitions"
          name="Definitions"
        />
        <MenuItem
          badge={<AiBadge flexible={true} />}
          href="/example"
          icon={<FaBoxes />}
          name="Examples"
        />
        <MenuItem
          href="/history"
          icon={<FaHistory />}
          longName="Search History"
          name="History"
        />
        <MenuItem
          href="/list"
          icon={<FaList />}
          longName="Word Lists"
          name="Lists"
        />
        <MenuItem href="/flashcard" icon={<IoMdFlash />} name="Flashcards" />
      </div>
      <div className={classes("section", "sub")}>
        <MenuItem
          href="/profile"
          icon={<FaUser />}
          longName="Profile"
          name="Profile"
        />
      </div>
    </div>
  </nav>
);
