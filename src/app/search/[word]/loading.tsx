import { SearchBar } from "./SearchBar";
import styles from "./page.module.scss";
import { Loading } from "@/app/components/Loading";

export default (): JSX.Element => (
  <main className={styles.container}>
    <SearchBar autoFocus={false} />
    <div className={styles.loadingContainer}>
      <Loading />
    </div>
  </main>
);
