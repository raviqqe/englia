import styles from "./loading.module.scss";
import { Loading } from "@/app/components.js";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
