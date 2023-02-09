import styles from "./PartOfSpeech.module.scss";
import { IPartOfSpeech } from "@/domain";
import { ExamplesButton } from "./ExamplesButton";
import { PartOfSpeechDefinition } from "./PartOfSpeechDefinition";

interface IProps {
  partOfSpeech: IPartOfSpeech;
  rich?: boolean;
}

export const PartOfSpeech = ({
  partOfSpeech: { attributes, partOfSpeech, definitions },
  rich,
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div>
      <h2 className={styles.title}>{partOfSpeech}</h2>
      {rich && (
        <p className={styles.attributes}>
          {attributes.map((attribute, index) => (
            <span key={attribute.name}>
              <i>{attribute.name}</i>
              {attribute.value && (
                <>
                  {" "}
                  <span className={styles.attributeValue}>
                    {attribute.value}
                  </span>
                </>
              )}
              {index !== attributes.length - 1 ? ", " : null}
            </span>
          ))}
        </p>
      )}
    </div>
    <ol className={styles.definitionList}>
      {definitions.map((definition) => (
        <li key={definition.description}>
          <PartOfSpeechDefinition definition={definition} rich={rich} />
        </li>
      ))}
    </ol>
  </div>
);
