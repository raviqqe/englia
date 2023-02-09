"use client";

import classNames from "classnames/bind";
import { useToggle } from "react-use";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";
import { IPartOfSpeechDefinition } from "@/domain";

const classes = classNames.bind(styles);

interface IProps {
  definition: IPartOfSpeechDefinition;
  rich?: boolean;
}

export const PartOfSpeechDefinition = ({
  definition: { description, examples },
  rich,
}: IProps): JSX.Element => {
  const [examplesShown, toggle] = useToggle(false);

  return (
    <div>
      {description}{" "}
      {examples.length > 0 && (
        <ExamplesButton on={examplesShown} onClick={toggle} />
      )}
      {rich && examples.length > 0 && (
        <ul className={classes("examples", { shown: examplesShown })}>
          {examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      )}
    </div>
  );
};
