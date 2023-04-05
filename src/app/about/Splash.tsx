import { type ReactNode } from "react";
import { SearchBar } from "../components/client";
import styles from "./Splash.module.scss";
import {
  WebAppBadge,
  AndroidAppBadge,
  WindowsAppBadge,
} from "@/app/components";
import classNames from "classnames";
import { headlineFont } from "./utilities";

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={classNames(styles.headline, headlineFont.className)}>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.anywhere}>ANYWHERE</span>.
      </p>
      <div className={styles.applicationLinks}>
        <AndroidAppBadge />
        <WindowsAppBadge />
        <WebAppBadge />
      </div>
    </div>
    <div className={styles.demo}>
      <SearchBar basePath="/about" className={styles.searchBar} />
      <div className={styles.wordDefinition}>{children}</div>
    </div>
  </section>
);
