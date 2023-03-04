import classNames from "classnames";
import styles from "./AttributeList.module.scss";
import { type IAttribute } from "@/domain";

interface IProps {
  attributes: IAttribute[];
  className?: string;
}

export const AttributeList = ({
  attributes,
  className,
}: IProps): JSX.Element | null => (
  <span className={classNames(styles.container, className)}>
    {attributes.map((attribute, index) => (
      <span key={attribute.name}>
        <i>{attribute.name}</i>
        {attribute.value && (
          <>
            {" "}
            <span className={styles.attributeValue}>{attribute.value}</span>
          </>
        )}
        {index !== attributes.length - 1 ? ", " : null}
      </span>
    ))}
  </span>
);
