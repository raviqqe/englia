import { Menu } from "./Menu";
import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { SearchHistory } from "@/app/components/client";

export const Page = (): JSX.Element => {
  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <Title>Search History</Title>
        <Menu />
      </div>
      <SearchHistory />
    </main>
  );
};
