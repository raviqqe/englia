"use client";

import classNames from "classnames/bind";
import { useToggle } from "react-use";
import { ExamplesButton } from "./ExamplesButton.js";
import styles from "./PartOfSpeechDefinition.module.scss.js";
// eslint-disable-next-line import/no-cycle
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList.js";
import { IPartOfSpeechDefinition } from "@/domain/index.js";

const classes = classNames.bind(styles);

interface IProps {
  definition: IPartOfSpeechDefinition;
}

export const PartOfSpeechDefinition = ({
  definition: { description, examples, subDefinitions },
}: IProps): JSX.Element => {
  const [examplesVisible, toggle] = useToggle(false);

  return (
    <div className={styles.container}>
      <div>
        {description}{" "}
        {examples.length > 0 && (
          <ExamplesButton on={examplesVisible} onClick={toggle} />
        )}
      </div>
      {examples.length > 0 && (
        <ul className={classes("examples", { visible: examplesVisible })}>
          {examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      )}
      <PartOfSpeechDefinitionList definitions={subDefinitions} />
    </div>
  );
};
