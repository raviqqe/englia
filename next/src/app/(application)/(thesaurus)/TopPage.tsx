import configuration from "@dictionary/application/configuration";
import { capitalize } from "@raviqqe/loscore";
import { Suspense, type ReactNode } from "react";
import styles from "./TopPage.module.css";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Section } from "@/app/components/Section.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordDefinitionPreviewList } from "@/app/components/WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.jsx";
import systemStyles from "@/app/styles/system.module.css";

interface Props {
  pluralTitle: string;
  welcomeMessage: ReactNode;
  antonyms: boolean;
}

export const TopPage = ({
  pluralTitle,
  welcomeMessage,
  antonyms,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>{capitalize(pluralTitle)}</Title>
    <div className={styles.content}>
      {welcomeMessage}
      <Section title={`Let's look up ${pluralTitle.toLowerCase()} of...`}>
        <WordDefinitionPreviewList>
          {configuration.thesaurus.words.map((word) => (
            <li key={word}>
              <Suspense
                fallback={
                  <WordDefinitionPreview
                    className={systemStyles.loading}
                    antonymLinkDisabled={!antonyms}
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
