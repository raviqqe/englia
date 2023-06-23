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
        Enhance your language choices with Englia Synonyms. Discover a wealth of
        alternative words to elevate your writing and communication. Explore
        now!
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
