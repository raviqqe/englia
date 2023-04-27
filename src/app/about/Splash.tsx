import classNames from "classnames";
import { type ReactNode } from "react";
import { SearchBar } from "../components/client";
import { Headline } from "./Headline";
import styles from "./Splash.module.scss";
import { headlineFont } from "./utilities";
import {
  WebAppBadge,
  AndroidAppBadge,
  WindowsAppBadge,
  IOsAppBadge,
} from "@/app/components";
import configuration from "@/configuration.json";
import { Description } from "./Description";

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.headlineContainer}>
      <Headline className={classNames(styles.headline, headlineFont.className)}>
        <span className={styles.green}>Search</span>,{" "}
        <span className={styles.blue}>Grasp</span>,{" "}
        <span className={styles.red}>Expand</span> Vocabulary
      </Headline>
      <Description className={styles.description}>
        Explore {configuration.name}, the AI-driven English dictionary for
        vocabulary growth. Enjoy swift searches, real-world examples, seamless
        history, personalized word lists, and adaptive flashcards. Master
        language effortlessly across devices.
      </Description>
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
