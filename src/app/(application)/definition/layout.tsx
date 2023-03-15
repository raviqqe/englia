import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { DefinitionPage } from "@/app/components";
import { SearchBar } from "@/app/components/client";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <DefinitionPage>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </DefinitionPage>
);
