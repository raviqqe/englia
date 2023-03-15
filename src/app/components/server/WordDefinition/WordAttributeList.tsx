import { Fragment } from "react";
import styles from "./WordAttributeList.module.scss";
import { type IAttribute } from "@/domain";

interface IProps {
  attributes: IAttribute[];
}

export const WordAttributeList = ({ attributes }: IProps): JSX.Element | null =>
  attributes.length > 0 ? (
    <p className={styles.container}>
      {attributes.map((attribute, index) => (
        <Fragment key={attribute.name}>
          <i className={styles.attributeName}>{attribute.name}</i>
          {attribute.value && (
            <>
              &nbsp;&nbsp;
              <span className={styles.attributeValue}>{attribute.value}</span>
            </>
          )}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
    </p>
  ) : null;
