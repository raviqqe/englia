import "@fontsource-variable/montserrat";
import configuration from "@dictionary/application/configuration";
import { map, range } from "@raviqqe/loscore";
import { type ReactNode } from "react";
import { ColorText } from "./ColorText.js";
import { Description } from "./Description.js";
import { Headline } from "./Headline.js";
import styles from "./Splash.module.scss";
import { ApplicationBadgeSet } from "~/app/components/ApplicationBadgeSet.js";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { useNavigate } from "react-router-dom";

const pageCount = 5;

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => {
  const navigate = useNavigate();
  const handleSubmit = useCallback(
    (word: string): void => {
      word = word.trim();

      if (!word) {
        return;
      }

      navigate(`/about/${decodeURIComponent(word)}`);
    },
    [navigate],
  );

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
        <SearchBar
          className={styles.searchBar}
          onSubmit={handleSubmit}
          onInput={handleSubmit}
        />
        <div className={styles.wordDefinition}>{children}</div>
      </div>
    </section>
  );
};
