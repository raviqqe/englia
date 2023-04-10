import { Fragment } from "react";
import styles from "./WordAttributeList.module.scss";
import { type Attribute } from "@/domain";

interface Props {
  attributes: Attribute[];
}

const Attributes = ({ attributes }: Props): JSX.Element => (
  <>
    {attributes.map((attribute, index) => (
      <Fragment key={attribute.name}>
        <i className={styles.name}>{attribute.name}</i>
        {attribute.values.map(({ attributes, value }, index) => (
          <Fragment key={value}>
            {index ? " or " : " "}
            {!!attributes.length && (
              <>
                <span className={styles.annotation}>
                  ({attributes.map(({ name }) => name).join(", ")})
                </span>{" "}
              </>
            )}
            <span className={styles.value}>{value}</span>
          </Fragment>
        ))}
        {index < attributes.length - 1 && ", "}
      </Fragment>
    ))}
  </>
);

export const WordAttributeList = ({ attributes }: Props): JSX.Element | null =>
  attributes.length > 0 ? (
    <p className={styles.container}>
      <Attributes attributes={attributes} />
    </p>
  ) : null;
