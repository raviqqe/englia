import { type ReactNode } from "react";
import styles from "./layout.module.css";
import { SearchBar } from "@/app/components/client/SearchBar.jsx";

export const dynamic = "force-static";

export const runtime = "nodejs";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </main>
);
