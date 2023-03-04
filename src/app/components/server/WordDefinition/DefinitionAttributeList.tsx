import styles from "./WordAttributeList.module.scss";
import { type IAttribute } from "@/domain";

interface IProps {
  attributes: IAttribute[];
}

export const DefinitionAttributeList = ({
  attributes,
}: IProps): JSX.Element => (
  <span className={styles.container}>
    (
    {attributes.map((attribute, index) => (
      <span key={attribute.name}>
        {attribute.name}
        {attribute.value && ": " + attribute.value}
        {index < attributes.length - 1 && ", "}
      </span>
    ))}
    )
  </span>
);
