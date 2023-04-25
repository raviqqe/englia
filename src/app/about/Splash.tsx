import classNames from "classnames";
import { type ReactNode } from "react";
import { SearchBar } from "../components/client";
import styles from "./Splash.module.scss";
import { headlineFont } from "./utilities";
import {
  WebAppBadge,
  AndroidAppBadge,
  WindowsAppBadge,
  IOsAppBadge,
} from "@/app/components";

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={classNames(styles.headline, headlineFont.className)}>
        Enlarge your vocabulary <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.anywhere}>ANYWHERE</span>.
      </p>
      <div className={styles.applicationLinks}>
        <AndroidAppBadge />
        <IOsAppBadge />
        <WindowsAppBadge />
        <WebAppBadge />
      </div>
    </div>
    <div className={styles.demo}>
      <SearchBar
        basePath="/about?word="
        className={styles.searchBar}
        searchParameter
      />
      <div className={styles.wordDefinition}>{children}</div>
    </div>
  </section>
);
