"use client";

import classNames from "classnames/bind";
import { useToggle } from "react-use";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
// eslint-disable-next-line import/no-cycle
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { useSettings } from "@/app/hooks";
import { IPartOfSpeechDefinition } from "@/domain";

const classes = classNames.bind(styles);

interface IProps {
  definition: IPartOfSpeechDefinition;
}

export const PartOfSpeechDefinition = ({
  definition: { description, examples, subDefinitions },
}: IProps): JSX.Element => {
  const [examplesShown, toggle] = useToggle(false);
  const { subscribed } = useSettings();

  return (
    <div className={styles.container}>
      <div>
        {description}{" "}
        {subscribed && examples.length > 0 && (
          <ExamplesButton on={examplesShown} onClick={toggle} />
        )}
      </div>
      {examples.length > 0 && (
        <ul className={classes("examples", { shown: examplesShown })}>
          {examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      )}
      <PartOfSpeechDefinitionList definitions={subDefinitions} />
    </div>
  );
};
