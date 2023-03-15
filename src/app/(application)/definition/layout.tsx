import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { Page } from "@/app/components";
import { SearchBar } from "@/app/components/client";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <Page>
    <SearchBar basePath="/definition" className={styles.searchBar} />
    {children}
  </Page>
);
