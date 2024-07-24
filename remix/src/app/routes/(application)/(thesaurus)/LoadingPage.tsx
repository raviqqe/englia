import styles from "./LoadingPage.module.scss";
import { Loading } from "~/app/components/Loading.js";

export const LoadingPage = (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
