import { Fragment } from "react";
import { LinkedText } from "../../LinkedText";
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
          <i>
            <LinkedText>{attribute.name}</LinkedText>
          </i>
          {attribute.value && (
            <>
              {" "}
              <span className={styles.attributeValue}>
                <LinkedText>{attribute.value}</LinkedText>
              </span>
            </>
          )}
          {index < attributes.length - 1 && ", "}
        </Fragment>
      ))}
    </p>
  ) : null;
