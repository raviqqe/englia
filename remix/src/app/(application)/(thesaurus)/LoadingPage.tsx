import styles from "./LoadingPage.module.css";
import { Loading } from "@/app/components/Loading.jsx";

export const LoadingPage = (): JSX.Element => (
  <div className={styles.container}>
    <Loading />
  </div>
);
