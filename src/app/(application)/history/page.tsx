import { type Metadata } from "next";
import { Menu } from "./Menu.jsx";
import styles from "./page.module.scss";
import { SearchHistory } from "@/app/components/client.js";
import { Title } from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";

export const runtime = "nodejs";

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
