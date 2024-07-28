import { type MetaFunction, Outlet, useNavigate } from "@remix-run/react";
import { isAntonymPage, useThesaurus } from "./hooks/thesaurus.js";
import styles from "./route.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import {
  buildAntonymUrl,
  buildSynonymUrl,
  createTitle,
  mergeMeta,
} from "~/app/utility.js";

export const meta: MetaFunction = ({ location, matches }) =>
  mergeMeta(matches, [
    { title: createTitle(isAntonymPage(location) ? "Antonyms" : "Synonyms") },
  ]);

export default (): JSX.Element => {
  const navigate = useNavigate();
  const { antonyms } = useThesaurus();

  return (
    <main className={styles.container}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) =>
          navigate(antonyms ? buildAntonymUrl(word) : buildSynonymUrl(word))
        }
      />
      <Outlet />
    </main>
  );
};
