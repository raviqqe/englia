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
          {attribute.values.length && (
            <>
              {" "}
              <span className={styles.attributeValue}>
                {/* TODO */}
                {attribute.values.join(" or ")}
              </span>
            </>
          )}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
    </p>
  ) : null;
