import { ExternalLink } from "./ExternalLink";
import styles from "./ReferenceList.module.scss";

interface IProps {
  word: string;
}

export const ReferenceList = async ({ word }: IProps): Promise<JSX.Element> => {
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
