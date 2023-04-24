import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { SearchBar } from "@/app/components/client.js";
import { DefinitionPage } from "@/app/components.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <DefinitionPage>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </DefinitionPage>
);
