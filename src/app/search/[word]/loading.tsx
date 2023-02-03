import styles from "./page.module.scss";
import { Loading } from "@/app/components/Loading";

export default (): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.loadingContainer}>
      <Loading />
    </div>
  </main>
);
