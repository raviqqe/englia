import styles from "./loading.module.css";
import { Loading } from "~/app/components/Loading.jsx";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
