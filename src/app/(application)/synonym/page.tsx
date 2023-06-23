import styles from "./page.module.scss";
import { AiBadge, Section, Title, WelcomeMessage } from "@/app/components.js";
import { WordDefinitionPreviewList } from "@/app/components/WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "@/app/components/client.js";
import configuration from "@/configuration.json";

export const runtime = "edge";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>Synonyms</Title>
    <div className={styles.content}>
      <WelcomeMessage emoji="🫶" title="Synonyms">
        Expand your language horizons with our AI-powered synonym search.
        Discover a rich array of alternative words to enhance your writing and
        communication. Unlock creativity and precision in your language choices.
        Explore Englia Synonyms and elevate your linguistic skills today!
      </WelcomeMessage>
      <Section title="Let's look up synonyms of...">
        <WordDefinitionPreviewList>
          {configuration.synonym.words.map((word) => (
            <li key={word}>
              <WordDefinitionPreview word={word} />
            </li>
          ))}
        </WordDefinitionPreviewList>
      </Section>
    </div>
  </div>
);
