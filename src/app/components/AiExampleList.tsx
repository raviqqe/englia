import { parseList } from "@/domain"
import styles from "./AiExampleList.module.scss"
import { LinkedText } from "./LinkedText"

interface Props { list: string}

export const AiExampleList = ({ list}:Props): JSX.Element => <div className={styles.ai}>
          <div className={styles.icon}>
            <AiIcon />
          </div>
          <ul className={styles.examples}>
            {parseList(value?.join("") ?? "").map((example) => (
              <li key={example}>
                <LinkedText words={[word]}>{example}</LinkedText>
              </li>
            ))}
          </ul>
