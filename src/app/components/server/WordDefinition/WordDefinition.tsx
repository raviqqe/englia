import classNames from "classnames";
import { Etymology } from "./Etymology";
import { SaveSearchHistory } from "./SaveSearchHistory";
import styles from "./WordDefinition.module.scss";
import { type IWordDefinition } from "@/domain";

interface IProps {
  className?: string;
  definition: IWordDefinition;
  actionable?: boolean;
}

export const WordDefinition = ({
  className,
  definition,
  actionable,
}: IProps): Promise<JSX.Element> => (
  <div className={classNames(styles.container, className)}>
    {definition.etymologies.map((etymology, index) => (
      <Etymology
        actionable={actionable}
        etymology={etymology}
        index={definition.etymologies.length > 1 ? index : undefined}
        key={index}
      />
    ))}
    {definition.etymologies[0] && (
      <SaveSearchHistory word={definition.etymologies[0].word} />
    )}
  </div>
);
