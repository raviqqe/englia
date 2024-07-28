import * as configuration from "@dictionary/application/configuration";
import { capitalize } from "@raviqqe/loscore";
import { Suspense, type ReactNode } from "react";
import styles from "./TopPage.module.scss";
import { AiBadge } from "~/app/components/AiBadge.js";
import { Section } from "~/app/components/Section.js";
import { Title } from "~/app/components/Title.js";
import { WordDefinitionPreviewList } from "~/app/components/WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "~/app/components/server/WordDefinitionPreview.js";
import systemStyles from "~/app/system.module.scss";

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
