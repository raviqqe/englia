import { interleave } from "@raviqqe/loscore";
import styles from "./PartOfSpeechList.module.scss";

interface Props {
  partsOfSpeech: string[];
}

export const PartOfSpeechList = ({ partsOfSpeech }: Props): JSX.Element => (
  // TODO Enable this rule when the `@vercel/og` package is fixed.
  // eslint-disable-next-line react/jsx-no-useless-fragment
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
