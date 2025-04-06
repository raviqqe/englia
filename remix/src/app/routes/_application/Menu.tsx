import "@fontsource-variable/roboto-slab";
import configuration from "@dictionary/application/configuration";
import { type JSX } from "react";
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
import { Link } from "react-router";
import styles from "./Menu.module.scss";
import { MenuItem } from "./MenuItem.js";
import { ApplicationName } from "~/app/components/ApplicationName.js";
import { HorizontalSeparator } from "~/app/components/HorizontalSeparator.js";
import { Image } from "~/app/components/Image.js";

const iconHeight = 30;

export const Menu = (): JSX.Element => (
  <nav className={styles.root}>
    <div className={styles.titleContainer}>
      <Link className={styles.title} prefetch="viewport" to="/about">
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
        icon={<FaSearch />}
        longName="Word Definitions"
        name="Definitions"
        to="/definition"
      />
      <MenuItem
        className={styles.synonyms}
        icon={<FaProjectDiagram />}
        name="Synonyms"
        to="/synonym"
      />
      <MenuItem
        className={styles.antonyms}
        icon={<FaArrowRightArrowLeft />}
        name="Antonyms"
        to="/antonym"
      />
      {/* TODO <MenuItem icon={<FaBoxes />} name="Examples" to="/example" /> */}
      <HorizontalSeparator className={styles.separator} />
      <MenuItem
        icon={<FaHistory />}
        longName="Search History"
        name="History"
        to="/history"
      />
      <MenuItem
        icon={<FaList />}
        longName="Word Lists"
        name="Lists"
        to="/list"
      />
      <MenuItem icon={<IoMdFlash />} name="Flashcards" to="/flashcard" />
      <MenuItem icon={<FaUser />} name="Profile" to="/profile" />
    </div>
  </nav>
);
