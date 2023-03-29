import styles from "./PartOfSpeech.module.scss";
import { PartOfSpeechDefinition } from "./PartOfSpeechDefinition";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { WordAttributeList } from "./WordAttributeList";
import type * as domain from "@/domain";

interface Props {
  actionable?: boolean;
  partOfSpeech: domain.PartOfSpeech;
}

export const PartOfSpeech = ({
  actionable,
  partOfSpeech: { attributes, partOfSpeech, definitions },
}: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.titleContainer}>
      <h2 className={styles.title}>{partOfSpeech}</h2>
      <WordAttributeList attributes={attributes} />
    </div>
    <PartOfSpeechDefinitionList
      actionable={actionable}
      component={PartOfSpeechDefinition}
      definitions={definitions}
    />
  </div>
);
