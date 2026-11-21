import "@fontsource-variable/montserrat";
import configuration from "@dictionary/application/configuration";
import { map, range } from "@raviqqe/loscore";
import { Fragment, type JSX, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { Link } from "~/app/components/Link.js";
import { AnchorLink } from "./AnchorLink.js";
import { AppLink } from "./AppLink.js";
import { appListAnchor } from "./anchor.js";
import { ColorText } from "./ColorText.js";
import { Description } from "./Description.js";
import { Headline } from "./Headline.js";
import styles from "./Splash.module.scss";

const pageCount = 5;

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <section className={styles.root}>
      <div className={styles.headlineContainer}>
        <Headline className={styles.headline} primary>
          <ColorText color="green">Discover</ColorText>,{" "}
          <ColorText color="blue">Grasp</ColorText>,{" "}
          <ColorText color="red">Expand</ColorText> Vocabulary
        </Headline>
        <Description className={styles.description}>
          {configuration.name} is a fast English dictionary with AI-generated
          examples, a thesaurus, word lists, and flashcards.
        </Description>
        <div className={styles.actions}>
          <AppLink>Open Web App</AppLink>
          <AnchorLink anchor={appListAnchor} className={styles.platforms}>
            Available on the web, Android, iOS, and Windows
          </AnchorLink>
        </div>
      </div>
      <div className={styles.demo}>
        {[
          ...map(range(pageCount), (index) => (
            <div className={styles.paper} key={index} />
          )),
        ]}
        <SearchBar
          className={styles.searchBar}
          onSubmit={(word) => navigate(`/about/${word}`)}
        />
        <p className={styles.suggestions}>
          Try:
          {configuration.about.suggestedWords.map((word) => (
            <Fragment key={word}>
              {" "}
              <Link prefetch="intent" to={`/about/${word}`}>
                {word}
              </Link>
            </Fragment>
          ))}
        </p>
        <div className={styles.wordDefinition}>{children}</div>
      </div>
    </section>
  );
};
