// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components/SearchBar";
import styles from "./Splash.module.scss";

export const Splash = (): JSX.Element => (
  <section className={styles.container}>
    <div>
      <p>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>faster</span> and{" "}
        <span className={styles.everywhere}>everywhere</span>.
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
