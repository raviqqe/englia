import type { JSX } from "react";
import { type MetaFunction, Outlet, useNavigate } from "react-router";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { buildDefinitionUrl, createTitle, mergeMeta } from "~/app/utility.js";
import styles from "./route.module.scss";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Word Definitions") }]);

export default (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <main className={styles.root}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) => navigate(buildDefinitionUrl(word))}
      />
      <Outlet />
    </main>
  );
};
