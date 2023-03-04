import styles from "./WordAttributeList.module.scss";
import { type IAttribute } from "@/domain";

interface IProps {
  attributes: IAttribute[];
}

export const WordAttributeList = ({ attributes }: IProps): JSX.Element | null =>
  attributes.length > 0 ? (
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
          {index < attributes.length - 1 && ", "}
        </span>
      ))}
    </p>
  ) : null;
