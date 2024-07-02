import { type ReactNode } from "react";
import styles from "./layout.module.css";
import { SearchBar } from "@/app/components/client/SearchBar.jsx";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath="/definitions" className={styles.searchBar} />
    {children}
  </main>
);
