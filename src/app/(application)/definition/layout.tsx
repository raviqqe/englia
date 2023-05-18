import { type ReactNode } from "react";
import styles from "./layout.module.scss.js";
import { SearchBar } from "@/app/components/client.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </main>
);
