import classNames from "classnames";
import { memo } from "react";
import { Etymology } from "./Etymology";
import { SaveSearchHistory } from "./SaveSearchHistory";
import styles from "./WordDefinition.module.scss";
import type * as domain from "@/domain";

interface Props {
  className?: string;
  definition: domain.WordDefinition;
  actionable?: boolean;
}

export const WordDefinition = memo(
  ({ className, definition, actionable }: Props): JSX.Element => (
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
  )
);
WordDefinition.displayName = "WordDefinition";
