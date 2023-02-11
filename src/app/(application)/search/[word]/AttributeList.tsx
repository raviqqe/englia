"use client";

import styles from "./AttributeList.module.scss";
import { useSettings } from "@/app/hooks";
import { IAttribute } from "@/domain";

interface IProps {
  attributes: IAttribute[];
}

export const AttributeList = ({ attributes }: IProps): JSX.Element | null => {
  const { subscribed } = useSettings();

  return subscribed ? (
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
  ) : null;
};
