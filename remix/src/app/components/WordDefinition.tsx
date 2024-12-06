import type * as domain from "@dictionary/domain";
import classNames from "classnames";
import { type JSX } from "react";
import { Etymology } from "./WordDefinition/Etymology.js";
import styles from "./WordDefinition.module.css";

interface Props {
  actionable?: boolean;
  className?: string;
  definition: domain.WordDefinition;
}

export const WordDefinition = ({
  actionable,
  className,
  definition,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    {definition.etymologies.map((etymology, index) => (
      <Etymology
        actionable={actionable}
        etymology={etymology}
        index={definition.etymologies.length > 1 ? index : undefined}
        key={index}
      />
    ))}
  </div>
);
