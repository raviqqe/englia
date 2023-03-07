import { type ReactNode } from "react";
import styles from "./Splash.module.scss";
import { SearchBar } from "@/app/components/client";

interface IProps {
  children: ReactNode;
}

export const Splash = ({ children }: IProps): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={styles.headline}>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.anywhere}>ANYWHERE</span>.
      </p>
      <SearchBar basePath="/about" />
    </div>
    <div className={styles.wordDefinitionContainer}>{children}</div>
  </section>
);
