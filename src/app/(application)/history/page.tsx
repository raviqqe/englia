import { type Metadata } from "next";
import { Menu } from "./Menu";
import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { createTitle } from "@/app/utilities";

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
