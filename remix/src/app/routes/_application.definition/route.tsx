import { type JSX } from "react";
import { type MetaFunction, Outlet, useNavigate } from "react-router";
import styles from "./route.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { buildDefinitionUrl, createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Word Definitions") }]);

export default (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <main className={styles.container}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) => navigate(buildDefinitionUrl(word))}
      />
      <Outlet />
    </main>
  );
};
