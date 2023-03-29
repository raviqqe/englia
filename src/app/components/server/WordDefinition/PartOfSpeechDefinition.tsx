import { LinkedText } from "../../LinkedText";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExampleList } from "./ExampleList";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { ExamplesProvider } from "./hooks/examples";
import type * as domain from "@/domain";

interface Props {
  definition: domain.PartOfSpeechDefinition;
}

export const PartOfSpeechDefinition = ({
  definition: { attributes, description, examples, subDefinitions },
}: Props): JSX.Element => (
  <ExamplesProvider>
    <div className={styles.container}>
      <div className={styles.definition}>
        {attributes.length > 0 && (
          <>
            <DefinitionAttributeList attributes={attributes} />{" "}
          </>
        )}
        <p className={styles.description}>
          <LinkedText>{description}</LinkedText>
        </p>
        {examples.length > 0 && (
          <>
            {" "}
            <ExamplesButton examples={examples} />
          </>
        )}
      </div>
      <ExampleList examples={examples} />
      <PartOfSpeechDefinitionList
        component={PartOfSpeechDefinition}
        definitions={subDefinitions}
      />
    </div>
  </ExamplesProvider>
);
