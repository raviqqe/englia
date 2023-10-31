import styles from "./LoadingPage.module.scss";
import { Loading } from "@/app/components/Loading.jsx";

export const LoadingPage = (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
