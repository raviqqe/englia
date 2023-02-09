"use client";

import { IPartOfSpeechDefinition } from "@/domain";
import classNames from "classnames/bind";
import { useToggle } from "react-use";
import { ExamplesButton } from "./ExamplesButton";
import styles from "./PartOfSpeechDefinition.module.scss";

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
      {description} <ExamplesButton on={examplesShown} onClick={toggle} />
      {rich && examples.length ? (
        <ul className={classes("examples", { shown: examplesShown })}>
          {examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};
