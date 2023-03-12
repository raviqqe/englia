import { LinkedText } from "../../LinkedText";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { type IPartOfSpeechDefinition } from "@/domain";

interface IProps {
  definition: IPartOfSpeechDefinition;
}

export const PartOfSpeechDefinition = ({
  definition: { attributes, description, examples, subDefinitions },
}: IProps): JSX.Element => {
  return (
    <div className={styles.container}>
      <div>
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
      <PartOfSpeechDefinitionList
        component={PartOfSpeechDefinition}
        definitions={subDefinitions}
      />
    </div>
  );
};
