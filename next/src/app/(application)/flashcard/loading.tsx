import styles from "./loading.module.css";
import { Loading } from "@/app/components/Loading.jsx";

export const runtime = "nodejs";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
