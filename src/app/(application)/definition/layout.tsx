import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { DefinitionPage } from "@/app/components";
import { SearchBar } from "@/app/components/client";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <DefinitionPage>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </DefinitionPage>
);
