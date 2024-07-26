import {
  MetaFunction,
  Outlet,
  useLoaderData,
  useMatches,
  useNavigate,
} from "@remix-run/react";
import styles from "./route.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { Title } from "~/app/components/Title.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { WordsOfTheDay } from "~/app/components/WordsOfTheDay.js";
import { createTitle, mergeMeta } from "~/app/utility.js";
import { wordsOfTheDayLister } from "~/main/edge/words-of-the-day-lister.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Word Definitions") }]);

export const loader = () => wordsOfTheDayLister.list();

export default (): JSX.Element => {
  const matches = useMatches();
  const navigate = useNavigate();
  const words = useLoaderData<typeof loader>();

  return (
    <main className={styles.container}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) => navigate(`/definition/${word}`)}
      />
      {matches.length < 4 ? (
        <div className={styles.content}>
          <Title>Word Definitions</Title>
          <div className={styles.wordsOfTheDay}>
            <WelcomeMessage emoji="📚" title="Definitions">
              Uncover word meanings instantly with Englia Definitions. Explore
              the power of our AI-driven English dictionary. Start now!
            </WelcomeMessage>
            <WordsOfTheDay words={words} />
          </div>
        </div>
      ) : (
        <Outlet />
      )}
    </main>
  );
};
