import type * as domain from "@dictionary/domain";
import { type JSX } from "react";
import styles from "./PartOfSpeech.module.css";
import { PartOfSpeechDefinition } from "./PartOfSpeechDefinition.js";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList.js";
import { WordAttributeList } from "./WordAttributeList.js";

interface Props {
  actionable?: boolean;
  partOfSpeech: domain.PartOfSpeech;
  word: string;
}

export const PartOfSpeech = ({
  actionable,
  partOfSpeech: { attributes, definitions, partOfSpeech },
  word,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.titleContainer}>
      <h3 className={styles.title}>{partOfSpeech}</h3>
      <WordAttributeList attributes={attributes} />
    </div>
    <PartOfSpeechDefinitionList
      actionable={actionable}
      component={PartOfSpeechDefinition}
      definitions={definitions}
      partOfSpeech={partOfSpeech}
      variants={attributes.flatMap(({ values }) =>
        values.map(({ value }) => value),
      )}
      word={word}
    />
  </div>
);
