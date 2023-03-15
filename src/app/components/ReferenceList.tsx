import { ExternalLink } from "./ExternalLink";
import styles from "./ReferenceList.module.scss";

export const ReferenceList = async (): Promise<JSX.Element> => {
  return (
    <div className={styles.container}>
      <h2>References</h2>
      <ul>
        <li>
          <ExternalLink href={wikipediaUrl}>Wikipedia</ExternalLink>
        </li>
      </ul>
    </div>
  );
};
