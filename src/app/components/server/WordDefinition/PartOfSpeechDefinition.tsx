"use client";

import classNames from "classnames/bind";
import { useToggle } from "react-use";
import { LinkedText } from "../../LinkedText";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { type IPartOfSpeechDefinition } from "@/domain";

const classes = classNames.bind(styles);

interface IProps {
  definition: IPartOfSpeechDefinition;
}

export const PartOfSpeechDefinition = ({
  definition: { attributes, description, examples, subDefinitions },
}: IProps): JSX.Element => {
  const [examplesVisible, toggle] = useToggle(false);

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
            <ExamplesButton on={examplesVisible} onClick={toggle} />
          </>
        )}
      </div>
      {examples.length > 0 && (
        <ul className={classes("examples", { visible: examplesVisible })}>
          {examples.map((example) => (
            <li key={example}>
              <LinkedText>{example}</LinkedText>
            </li>
          ))}
        </ul>
      )}
      <PartOfSpeechDefinitionList
        component={PartOfSpeechDefinition}
        definitions={subDefinitions}
      />
    </div>
  );
};
