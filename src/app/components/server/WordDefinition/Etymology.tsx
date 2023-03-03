import { isNumber } from "lodash";
import { AddToListButton } from "../../client/index.js";
import styles from "./Etymology.module.scss";
import { PartOfSpeech } from "./PartOfSpeech.js";
import { Pronunciation } from "./Pronunciation.js";
import { type IEtymology } from "@/domain/index.js";

interface IProps {
  etymology: IEtymology;
  actionable?: boolean;
  index?: number;
}

export const Etymology = ({
  etymology,
  actionable: actionsEnabled,
  index,
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.wordContainer}>
      <div className={styles.literal}>
        <h1 className={styles.word}>
          {etymology.word}
          {isNumber(index) && <sup className={styles.index}>{index + 1}</sup>}
        </h1>
        {actionsEnabled && (
          <div className={styles.actions}>
            <AddToListButton word={etymology.word} />
          </div>
        )}
      </div>
      {etymology.pronunciation && (
        <Pronunciation
          pronunciation={etymology.pronunciation}
          word={etymology.word}
        />
      )}
    </div>
    <ul className={styles.partsOfSpeech}>
      {etymology.partsOfSpeech.map((partOfSpeech) => (
        <li key={partOfSpeech.partOfSpeech}>
          <PartOfSpeech partOfSpeech={partOfSpeech} />
        </li>
      ))}
    </ul>
  </div>
);
