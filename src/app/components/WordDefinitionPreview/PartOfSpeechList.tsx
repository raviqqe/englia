import { interleave } from "@raviqqe/hidash/array.js";
import styles from "./PartOfSpeechList.module.scss";
import { use } from "react";

interface Props {
  partsOfSpeech: string[] | (() => Promise<string[]>);
}

export const PartOfSpeechList = ({ partsOfSpeech }: Props): JSX.Element => (
  <>
    {interleave(
      use(
        (typeof partsOfSpeech === "function"
          ? partsOfSpeech
          : async () => partsOfSpeech)()
      ).map((part) => (
        <span className={styles.partOfSpeech} key={part}>
          {part}
        </span>
      )),
      (index) => (
        <span className={styles.separator} key={index}>
          {" / "}
        </span>
      )
    )}
  </>
);
