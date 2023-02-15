// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components/SearchBar";
import styles from "./Splash.module.scss";

export const Splash = (): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={styles.headline}>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.everywhere}>EVERYWHERE</span>.
      </p>
      <SearchBar />
    </div>
    <iframe
      className={styles.screen}
      src="/search/apple"
      title="Search"
    ></iframe>
  </section>
);
