import type * as domain from "@dictionary/domain";
import { type JSX } from "react";
import { AddToListButton } from "../client/AddToListButton.js";
import { ShareButton } from "../client/ShareButton.js";
import styles from "./Etymology.module.css";
import { PartOfSpeech } from "./PartOfSpeech.js";
import { Pronunciation } from "./Pronunciation.js";

interface Props {
  actionable?: boolean;
  etymology: domain.Etymology;
  index?: number;
}

export const Etymology = ({
  actionable,
  etymology,
  index,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.wordContainer}>
      <div className={styles.literal}>
        <h2 className={styles.word}>
          {etymology.word}
          {typeof index === "number" && (
            <sup className={styles.index}>{index + 1}</sup>
          )}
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
