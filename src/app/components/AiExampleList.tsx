import styles from "./AiExampleList.module.scss"

export const AiExampleList = () : JSX.Element => <div className={styles.ai}>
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
