import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import styles from "./NotFound.module.scss";

export const NotFound = (): JSX.Element => (
  <div className={styles.container}>
    <WordNotFoundMessage />
  </div>
);
