"use client";

import classNames from "classnames/bind";
import { useToggle } from "react-use";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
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
    <div>
      {description}{" "}
      {subscribed && examples.length > 0 && (
        <ExamplesButton on={examplesShown} onClick={toggle} />
      )}
      <ul className={classes("examples", { shown: examplesShown })}>
        {examples.map((example) => (
          <li key={example}>{example}</li>
        ))}
      </ul>
      {subDefinitions.length > 0 && (
        <ol>
          {subDefinitions.map((definition) => (
            <li key={definition.description}>
              <PartOfSpeechDefinition definition={definition} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};
