import classNames from "classnames";
import { Etymology } from "./Etymology.js";
import { SaveSearchHistory } from "./SaveSearchHistory.js";
import styles from "./WordDefinition.module.scss.js";
import type * as domain from "@/domain.js";

interface Props {
  className?: string;
  definition: domain.WordDefinition;
  actionable?: boolean;
}

export const WordDefinition = ({
  className,
  definition,
  actionable,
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
    {actionable && definition.etymologies[0] && (
      <SaveSearchHistory word={definition.etymologies[0].word} />
    )}
  </div>
);
