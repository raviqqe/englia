import { type Attribute } from "@dictionary/domain";
import { Fragment, type JSX } from "react";
import styles from "./WordAttributeList.module.css";

interface Props {
  attributes: Attribute[];
}

export const WordAttributeList = ({ attributes }: Props): JSX.Element | null =>
  attributes.length > 0 ? (
    <p className={styles.container}>
      {attributes.map((attribute, index) => (
        <Fragment key={attribute.name}>
          <i className={styles.name}>{attribute.name}</i>
          {attribute.values.map(({ attributes, value }, index) => (
            <Fragment key={value}>
              {index ? " or " : " "}
              {!!attributes.length && (
                <>
                  <span className={styles.annotation}>
                    (
                    {attributes.map(({ name }, index) => (
                      <Fragment key={name}>
                        <i>{name}</i>
                        {index < attributes.length - 1 && ", "}
                      </Fragment>
                    ))}
                    )
                  </span>{" "}
                </>
              )}
              <span className={styles.value}>{value}</span>
            </Fragment>
          ))}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
    </p>
  ) : null;
