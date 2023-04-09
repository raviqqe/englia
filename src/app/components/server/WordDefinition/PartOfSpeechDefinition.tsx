import { compact } from "lodash-unified";
import { LinkedText } from "../../LinkedText";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExampleList } from "./ExampleList";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { ExamplesProvider } from "./hooks/examples";
import type * as domain from "@/domain";

interface Props {
  actionable?: boolean;
  definition: domain.PartOfSpeechDefinition;
  word: string;
}

export const PartOfSpeechDefinition = ({
  actionable,
  definition: { attributes, description, examples, subDefinitions },
  word,
}: Props): JSX.Element => (
  <ExamplesProvider>
    <div className={styles.container}>
      <p className={styles.definition}>
        {attributes.length > 0 && (
          <>
            <DefinitionAttributeList attributes={attributes} />{" "}
          </>
        )}
        {actionable ? <LinkedText>{description}</LinkedText> : description}
        {actionable && examples.length > 0 && (
          <>
            {" "}
            <ExamplesButton examples={examples} />
          </>
        )}
      </p>
      <ExampleList
        examples={examples}
        word={word}
        variants={compact(attributes.map(({ value }) => value))}
      />
      <PartOfSpeechDefinitionList
        actionable={actionable}
        component={PartOfSpeechDefinition}
        definitions={subDefinitions}
        word={word}
      />
    </div>
  </ExamplesProvider>
);
