import { Outlet, useNavigate } from "@remix-run/react";
import styles from "./route.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { buildAntonymUrl, buildSynonymUrl } from "~/app/utility.js";
import { useThesaurus } from "./hooks/thesaurus.js";

export const Layout = (): JSX.Element => {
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
