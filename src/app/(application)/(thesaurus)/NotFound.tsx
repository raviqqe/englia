import styles from "./NotFound.module.scss";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";

export const NotFound = (): JSX.Element => (
  <div className={styles.container}>
    <WordNotFoundMessage />
  </div>
);
