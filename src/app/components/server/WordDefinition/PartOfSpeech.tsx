import { compact } from "lodash-unified";
import styles from "./PartOfSpeech.module.scss";
import { PartOfSpeechDefinition } from "./PartOfSpeechDefinition.jsx";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList.jsx";
import { WordAttributeList } from "./WordAttributeList.jsx";
import type * as domain from "@/domain.js";

interface Props {
  actionable?: boolean;
  partOfSpeech: domain.PartOfSpeech;
  word: string;
}

export const PartOfSpeech = ({
  actionable,
  partOfSpeech: { attributes, partOfSpeech, definitions },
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
      variants={compact(
        attributes.flatMap(({ values }) => values.map(({ value }) => value)),
      )}
      word={word}
    />
  </div>
);
