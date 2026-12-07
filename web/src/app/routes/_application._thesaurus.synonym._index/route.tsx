import configuration from "@dictionary/application/configuration";
import { capitalize } from "@raviqqe/loscore";
import { type JSX, Suspense } from "react";
import { AiBadge } from "~/app/components/AiBadge.js";
import { WordDefinitionPreview } from "~/app/components/client/WordDefinitionPreview.js";
import { Section } from "~/app/components/Section.js";
import { Title } from "~/app/components/Title.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { WordDefinitionPreviewList } from "~/app/components/WordDefinitionPreviewList.js";
import systemStyles from "~/app/system.module.scss";
import { useThesaurus } from "../_application._thesaurus/hooks/thesaurus.js";
import styles from "./route.module.scss";

export default (): JSX.Element => {
  const { antonyms } = useThesaurus();
  const pluralTitle = antonyms ? "antonyms" : "synonyms";

  return (
    <div className={styles.content}>
      <Title badge={<AiBadge />}>{capitalize(pluralTitle)}</Title>
      <div className={styles.description}>
        {antonyms ? (
          <WelcomeMessage emoji="🐜" title="Antonyms">
            Explore Englia Antonyms! Enrich your vocabulary and communication
            with our AI-powered antonym search. Discover contrasting words for
            greater expression. Elevate your language skills now!
          </WelcomeMessage>
        ) : (
          <WelcomeMessage emoji="🫶" title="Synonyms">
            Enhance your language choices with Englia Synonyms. Discover a
            wealth of alternative words to elevate your writing and
            communication. Explore now!
          </WelcomeMessage>
        )}
        <Section title={`Let's look up ${pluralTitle.toLowerCase()} of...`}>
          <WordDefinitionPreviewList>
            {configuration.thesaurus.words.map((word) => (
              <li key={word}>
                <Suspense
                  fallback={
                    <WordDefinitionPreview
                      antonymLinkDisabled={!antonyms}
                      className={systemStyles.loading}
                      synonymLinkDisabled={antonyms}
                      word={configuration.loaderWord}
                    />
                  }
                >
                  <WordDefinitionPreview
                    antonymLinkDisabled={!antonyms}
                    synonymLinkDisabled={antonyms}
                    word={word}
                  />
                </Suspense>
              </li>
            ))}
          </WordDefinitionPreviewList>
        </Section>
      </div>
    </div>
  );
};
