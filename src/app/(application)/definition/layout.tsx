import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./page.module.scss";
import { SearchBar } from "@/app/components/client";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => {
  return (
    <main className={styles.container}>
      <div className={classNames(styles.searchBar, styles.top)}>
        <SearchBar basePath="/definition" />
      </div>
      <div className={styles.content}>{children}</div>
      <div className={classNames(styles.searchBar, styles.bottom)}>
        <SearchBar basePath="/definition" />
      </div>
    </main>
  );
};
