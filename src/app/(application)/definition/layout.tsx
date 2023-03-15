import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { SearchBar } from "@/app/components/client";
import { ReferenceList } from "@/app/components/ReferenceList";
import { Page } from "@/app/components";

interface IProps {
  params: { word?: string };
  children: ReactNode;
}

export default ({ params: { word }, children }: IProps): JSX.Element => (
  <Page sideBar={word && <ReferenceList word={word} />}>
    <div className={classNames(styles.searchBar, styles.top)}>
      <SearchBar basePath="/definition" />
    </div>
    <div className={styles.content}>{children}</div>
    <div className={classNames(styles.searchBar, styles.bottom)}>
      <SearchBar basePath="/definition" />
    </div>
  </Page>
);
