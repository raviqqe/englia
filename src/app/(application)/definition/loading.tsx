import styles from "./loading.module.scss.js";
import { Loading } from "@/app/components.js";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
