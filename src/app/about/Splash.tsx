import { type ReactNode } from "react";
import { WebAppBadge } from "../components/WebAppBadge";
import styles from "./Splash.module.scss";
import { GooglePlayStoreBadge, MicrosoftStoreBadge } from "@/app/components";
import { SearchBar } from "@/app/components/client";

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
      <SearchBar basePath="/about" />
      <div className={styles.applicationLinks}>
        <GooglePlayStoreBadge />
        <MicrosoftStoreBadge />
        <WebAppBadge />
      </div>
    </div>
    <div className={styles.wordDefinitionContainer}>{children}</div>
  </section>
);
