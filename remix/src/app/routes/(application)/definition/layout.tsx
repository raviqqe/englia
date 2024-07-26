import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar
      className={styles.searchBar}
      onSubmit={(word) => `/definition/${word}`}
    />
    {children}
  </main>
);
