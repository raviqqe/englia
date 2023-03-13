import { LinkedText } from "../../LinkedText";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExamplesButton } from "./ExamplesButton";
import { ExamplesList } from "./ExamplesList";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { ExamplesProvider } from "./hooks/examples";
import { type IPartOfSpeechDefinition } from "@/domain";

interface IProps {
  definition: IPartOfSpeechDefinition;
}

export const PartOfSpeechDefinition = ({
  definition: { attributes, description, examples, subDefinitions },
}: IProps): JSX.Element => (
  <ExamplesProvider>
    <div className={styles.container}>
      <div className={styles.definition}>
        {attributes.length > 0 && (
          <>
            <DefinitionAttributeList attributes={attributes} />{" "}
          </>
        )}
        <LinkedText>{description}</LinkedText>
        {examples.length > 0 && (
          <>
            {" "}
            <ExamplesButton examples={examples} />
          </>
        )}
      </div>
      <ExamplesList examples={examples} />
      <PartOfSpeechDefinitionList
        component={PartOfSpeechDefinition}
        definitions={subDefinitions}
      />
    </div>
  </ExamplesProvider>
);
