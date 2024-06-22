import configuration from "@dictionary/application/configuration";
import classNames from "classnames/bind.js";
import { defaultImport } from "default-import";
import { Roboto_Slab } from "next/font/google";
import defaultLink from "next/link.js";
import {
  FaBoxes,
  FaHistory,
  FaList,
  FaProjectDiagram,
  FaSearch,
  FaUser,
} from "react-icons/fa";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { IoMdFlash } from "react-icons/io";
import { ApplicationName } from "../components/ApplicationName.jsx";
import { HorizontalSeparator } from "../components/HorizontalSeparator.jsx";
import { Image } from "../components/Image.jsx";
import styles from "./Menu.module.css";
import { MenuItem } from "./MenuItem.jsx";

const Link = defaultImport(defaultLink);

const iconHeight = 30;
const classes = classNames.bind(styles);
const subtitleFont = Roboto_Slab({ subsets: ["latin"] });

export const Menu = (): JSX.Element => (
  <nav className={styles.container}>
    <div className={classes("titleContainer", subtitleFont.className)}>
      <Link className={styles.title} href="/about" prefetch={false}>
        <Image
          alt="Logo"
          height={iconHeight}
          src="/monochrome-icon.svg"
          width={iconHeight * 0.94}
        />
        <ApplicationName />
      </Link>
      <p className={styles.subtitle}>{configuration.subtitle}</p>
    </div>
    <div className={styles.items}>
      <MenuItem
        href="/definition"
        icon={<FaSearch />}
        longName="Word Definitions"
        name="Definitions"
      />
      <MenuItem
        className={styles.synonyms}
        href="/synonym"
        icon={<FaProjectDiagram />}
        name="Synonyms"
      />
      <MenuItem
        className={styles.antonyms}
        href="/antonym"
        icon={<FaArrowRightArrowLeft />}
        name="Antonyms"
      />
      {configuration.example.enabled && (
        <MenuItem href="/example" icon={<FaBoxes />} name="Examples" />
      )}
      <HorizontalSeparator className={styles.separator} />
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
      <MenuItem href="/profile" icon={<FaUser />} name="Profile" />
    </div>
  </nav>
);
