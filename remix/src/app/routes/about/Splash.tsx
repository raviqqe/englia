import "@fontsource-variable/montserrat";
import configuration from "@dictionary/application/configuration";
import { map, range } from "@raviqqe/loscore";
import { useNavigate } from "@remix-run/react";
import { type ReactNode } from "react";
import { ColorText } from "./ColorText.js";
import { Description } from "./Description.js";
import { Headline } from "./Headline.js";
import styles from "./Splash.module.scss";
import { ApplicationBadgeSet } from "~/app/components/ApplicationBadgeSet.js";
import { SearchBar } from "~/app/components/client/SearchBar.js";

const pageCount = 5;

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <section className={styles.container}>
      <div className={styles.headlineContainer}>
        <Headline className={styles.headline}>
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
        <div className={styles.content}>
          <SearchBar
            className={styles.searchBar}
            onSubmit={(word) => navigate(`/about/${word}`)}
          />
          <div className={styles.wordDefinition}>{children}</div>
        </div>
      </div>
    </section>
  );
};
