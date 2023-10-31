import { type Metadata } from "next";
import { Menu } from "./Menu.jsx";
import styles from "./page.module.scss";
import { SearchHistory } from "@/app/components/client/SearchHistory.jsx";
import { Title } from "@/app/components/Title.jsx";
import { createTitle } from "@/app/utility.js";

export const runtime = "edge";

export const metadata: Metadata = { title: createTitle("Search History") };

export default (): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.header}>
      <Title>Search History</Title>
      <Menu />
    </div>
    <SearchHistory />
  </main>
);
