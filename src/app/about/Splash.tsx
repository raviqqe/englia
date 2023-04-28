import classNames from "classnames";
import { type ReactNode } from "react";
import { SearchBar } from "../components/client";
import { ColorText } from "./ColorText";
import { Description } from "./Description";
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
import { range } from "lodash-unified";

const pageCount = 5;

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.headlineContainer}>
      <Headline className={classNames(styles.headline, headlineFont.className)}>
        <ColorText color="green">Discover</ColorText>,{" "}
        <ColorText color="blue">Grasp</ColorText>,{" "}
        <ColorText color="red">Expand</ColorText> Vocabulary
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
      {range(pageCount).map((index) => (
        <div className={styles.paper} key={index} />
      ))}
      <SearchBar
        basePath="/about"
        className={styles.searchBar}
        searchParameter
      />
      <div className={styles.wordDefinition}>{children}</div>
    </div>
  </section>
);
