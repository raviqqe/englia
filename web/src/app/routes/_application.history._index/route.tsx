import { useLocalStorage } from "@mantine/hooks";
import type { JSX } from "react";
import type { MetaFunction } from "react-router";
import { SearchHistory } from "~/app/components/client/SearchHistory.js";
import { Title } from "~/app/components/Title.js";
import { createTitle, mergeMeta } from "~/app/utility.js";
import { Menu } from "./Menu.js";
import styles from "./route.module.css";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Search History") }]);

export default (): JSX.Element => {
  const [preview = false, setPreview] = useLocalStorage({
    defaultValue: false,
    key: "search-history-preview",
  });

  return (
    <main className={styles.root}>
      <div className={styles.header}>
        <Title>Search History</Title>
        <Menu onPreviewChange={setPreview} preview={preview} />
      </div>
      <SearchHistory preview={preview} />
    </main>
  );
};
