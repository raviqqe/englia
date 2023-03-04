import { Fragment } from "react";
import styles from "./DefinitionAttributeList.module.scss";
import { type IAttribute } from "@/domain";

interface IProps {
  attributes: IAttribute[];
}

export const DefinitionAttributeList = ({
  attributes,
}: IProps): JSX.Element | null =>
  attributes.length > 0 ? (
    <span className={styles.container}>
      (
      {attributes.map((attribute, index) => (
        <Fragment key={attribute.name}>
          {attribute.name}
          {attribute.value && ": " + attribute.value}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
      )
    </span>
  ) : null;
