import { Fragment } from "react";
import styles from "./WordAttributeList.module.scss";
import { type Attribute } from "@/domain";

interface Props {
  attributes: Attribute[];
}

export const WordAttributeList = ({ attributes }: Props): JSX.Element | null =>
  attributes.length > 0 ? (
    <p className={styles.container}>
      {attributes.map((attribute, index) => (
        <Fragment key={attribute.name}>
          <i className={styles.attributeName}>{attribute.name}</i>
          {attribute.values.map(({ value }, index) => (
            <Fragment key={value}>
              {index === 0 ? " " : ", "}
              <span className={styles.attributeValue}>{value}</span>
            </Fragment>
          ))}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
    </p>
  ) : null;
