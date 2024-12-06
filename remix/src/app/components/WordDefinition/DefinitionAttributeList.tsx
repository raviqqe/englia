import { type Attribute } from "@dictionary/domain";
import { Fragment, type JSX } from "react";
import styles from "./DefinitionAttributeList.module.css";

interface Props {
  attributes: Attribute[];
}

export const DefinitionAttributeList = ({
  attributes,
}: Props): JSX.Element | null =>
  attributes.length > 0 ? (
    <span className={styles.container}>
      (
      {attributes.map((attribute, index) => (
        <Fragment key={attribute.name}>
          {attribute.name}
          {!!attribute.values.length &&
            ": " + attribute.values.map(({ value }) => value).join(", ")}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
      )
    </span>
  ) : null;
