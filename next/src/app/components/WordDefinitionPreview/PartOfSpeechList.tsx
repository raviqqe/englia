import { interleave } from "@raviqqe/loscore";
import styles from "./PartOfSpeechList.module.css";

interface Props {
  partsOfSpeech: string[];
}

// TODO Enable this rule when the `@vercel/og` package is fixed.
// eslint-disable-next-line react/jsx-no-useless-fragment
export const PartOfSpeechList = ({ partsOfSpeech }: Props): JSX.Element => (
  <>
    {[
      ...interleave(
        partsOfSpeech.map((part) => (
          <span className={styles.partOfSpeech} key={part}>
            {part}
          </span>
        )),
        (index) => (
          <span className={styles.separator} key={index}>
            {" / "}
          </span>
        ),
      ),
    ]}
  </>
);
