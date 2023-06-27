import { isNumber } from "lodash-unified";
import styles from "./Etymology.module.scss";
import { PartOfSpeech } from "./PartOfSpeech.jsx";
import { Pronunciation } from "./Pronunciation.jsx";
import { AddToListButton } from "@/app/components/client/AddToListButton.jsx";
import { ShareButton } from "@/app/components/client/ShareButton.jsx";
import type * as domain from "@/domain.js";

interface Props {
  etymology: domain.Etymology;
  actionable?: boolean;
  index?: number;
}

export const Etymology = ({
  etymology,
  actionable,
  index,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.wordContainer}>
      <div className={styles.literal}>
        <h2 className={styles.word}>
          {etymology.word}
          {isNumber(index) && <sup className={styles.index}>{index + 1}</sup>}
        </h2>
        {actionable && (
          <div className={styles.actions}>
            <AddToListButton word={etymology.word} />
            <ShareButton />
          </div>
        )}
      </div>
      {etymology.pronunciation && (
        <Pronunciation
          actionable={actionable}
          pronunciation={etymology.pronunciation}
          word={etymology.word}
        />
      )}
    </div>
    <ul className={styles.partsOfSpeech}>
      {etymology.partsOfSpeech.map((partOfSpeech) => (
        <li key={partOfSpeech.partOfSpeech}>
          <PartOfSpeech
            actionable={actionable}
            partOfSpeech={partOfSpeech}
            word={etymology.word}
          />
        </li>
      ))}
    </ul>
  </div>
);
