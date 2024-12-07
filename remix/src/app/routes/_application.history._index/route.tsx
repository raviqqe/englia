import { useState, type JSX } from "react";
import { type MetaFunction } from "react-router";
import { Menu } from "./Menu.js";
import styles from "./route.module.css";
import { Title } from "~/app/components/Title.js";
import { SearchHistory } from "~/app/components/client/SearchHistory.js";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Search History") }]);

export default (): JSX.Element => {
  const [preview, setPreview] = useState(false);

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <Title>Search History</Title>
        <Menu preview={preview} onPreviewChange={setPreview} />
      </div>
      <SearchHistory preview={preview} />
    </main>
  );
};
