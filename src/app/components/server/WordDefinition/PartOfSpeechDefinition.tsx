import { LinkedText } from "../../LinkedText";
import { PillSwitch } from "../../PillSwitch";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExampleButton } from "./ExampleButton";
import { ExampleList } from "./ExampleList";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { ExamplesProvider } from "./hooks/examples";
import type * as domain from "@/domain";

interface Props {
  actionable?: boolean;
  definition: domain.PartOfSpeechDefinition;
  variants: string[];
  word: string;
}

export const PartOfSpeechDefinition = ({
  actionable,
  definition: { attributes, description, examples, subDefinitions },
  word,
  variants,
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
        {actionable && (
          <>
            {" "}
            <ExampleButton />
          </>
        )}
        {actionable && examples.length > 0 && (
          <>
            {" "}
            <ExamplesButton examples={examples} />
          </>
        )}
      </p>
      <ExampleList examples={examples} variants={variants} word={word} />
      <PartOfSpeechDefinitionList
        actionable={actionable}
        component={PartOfSpeechDefinition}
        definitions={subDefinitions}
        variants={variants}
        word={word}
      />
    </div>
  </ExamplesProvider>
);
