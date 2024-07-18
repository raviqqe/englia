import styles from "./NotFound.module.css";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.jsx";

export const NotFound = (): JSX.Element => (
  <div className={styles.container}>
    <WordNotFoundMessage />
  </div>
);
