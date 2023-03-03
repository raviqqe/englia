import styles from "./AttributeList.module.scss";
import { type IAttribute } from "@/domain/index.js";

interface IProps {
  attributes: IAttribute[];
}

export const AttributeList = ({ attributes }: IProps): JSX.Element | null => (
  <p className={styles.container}>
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
  </p>
);
