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
        <ApplicationName className={styles.applicationName} /> is an AI-powered
        English dictionary and vocabulary builder. It is equipped with swift
        searches, real-life examples, automatic search history, personalized
        word lists, and customizable flashcards. Our multi-platform app is
        available on any of your devices. Master language effortlessly!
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
