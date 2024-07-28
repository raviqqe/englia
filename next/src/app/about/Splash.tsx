import * as configuration from "@dictionary/application/configuration";
import { map, range } from "@raviqqe/loscore";
import classNames from "classnames";
import { type ReactNode } from "react";
import { SearchBar } from "../components/client/SearchBar.jsx";
import { ColorText } from "./ColorText.jsx";
import { Description } from "./Description.jsx";
import { Headline } from "./Headline.jsx";
import styles from "./Splash.module.css";
import { headlineFont } from "./utility.js";
import { ApplicationBadgeSet } from "@/app/components/ApplicationBadgeSet.jsx";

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
      <ApplicationBadgeSet className={styles.applicationBadges} />
    </div>
    <div className={styles.demo}>
      {[
        ...map(range(pageCount), (index) => (
          <div className={styles.paper} key={index} />
        )),
      ]}
      <SearchBar
        basePath="/about"
        className={styles.searchBar}
        searchParameter
      />
      <div className={styles.wordDefinition}>{children}</div>
    </div>
  </section>
);
