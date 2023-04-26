import classNames from "classnames";
import { type ReactNode } from "react";
import { SearchBar } from "../components/client";
import styles from "./Splash.module.scss";
import { headlineFont } from "./utilities";
import {
  WebAppBadge,
  AndroidAppBadge,
  WindowsAppBadge,
  IOsAppBadge,
  ApplicationName,
} from "@/app/components";

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.headlineContainer}>
      <p className={classNames(styles.headline, headlineFont.className)}>
        <span className={styles.green}>Search</span>,{" "}
        <span className={styles.blue}>Grasp</span>,{" "}
        <span className={styles.red}>Expand</span> Vocabulary
      </p>
      <p className={styles.description}>
        Discover <ApplicationName className={styles.applicationName} />, the
        cutting-edge AI-powered English dictionary and vocabulary enhancement
        tool. Experience rapid searches, real-world examples, seamless search
        history management, tailored word lists, and adaptive flashcards. Our
        versatile, multi-platform app adapts to all your devices, empowering you
        to master language effortlessly and efficiently.
      </p>
      <div className={styles.applicationLinks}>
        <AndroidAppBadge />
        <IOsAppBadge />
        <WindowsAppBadge />
        <WebAppBadge />
      </div>
    </div>
    <div className={styles.demo}>
      <SearchBar
        basePath="/about"
        className={styles.searchBar}
        searchParameter
      />
      <div className={styles.wordDefinition}>{children}</div>
    </div>
  </section>
);
