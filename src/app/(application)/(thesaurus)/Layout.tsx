import { type ReactNode } from "react";
import styles from "./Layout.module.scss";
import { SearchBar } from "@/app/components/client/SearchBar.js";

interface Props {
  basePath: string;
  children: ReactNode;
}

export const Layout = ({ basePath, children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath={basePath} className={styles.searchBar} />
    {children}
  </main>
);
