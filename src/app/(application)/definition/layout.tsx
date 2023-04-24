import { type ReactNode } from "react";
import styles from "./layout.module.scss.js";
import { DefinitionPage } from "@/app/components.js";
import { SearchBar } from "@/app/components/client.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <DefinitionPage>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </DefinitionPage>
);
