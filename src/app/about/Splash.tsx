import { type ReactNode } from "react";
import { WebAppBadge } from "../components/WebAppBadge";
import { SearchBar } from "../components/client";
import styles from "./Splash.module.scss";
import { GooglePlayStoreBadge, MicrosoftStoreBadge } from "@/app/components";

interface Props {
  children: ReactNode;
}

export const Splash = ({ children }: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={styles.headline}>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.anywhere}>ANYWHERE</span>.
      </p>
      <div className={styles.applicationLinks}>
        <GooglePlayStoreBadge />
        <MicrosoftStoreBadge />
        <WebAppBadge />
      </div>
    </div>
    <div className={styles.demo}>
      <SearchBar basePath="/about" className={styles.searchBar} />
      <div className={styles.wordDefinition}>{children}</div>
    </div>
  </section>
);
