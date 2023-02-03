import styles from "./page.module.scss";
import { Loading } from "@/app/components/Loading";

export default (): JSX.Element => (
  <main className={styles.container}>
    <Loading className={styles.loading} />
  </main>
);
