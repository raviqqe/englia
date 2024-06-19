import { capitalize } from "@raviqqe/loscore";
import { type ReactNode } from "react";
import styles from "./TopPage.module.css";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Section } from "@/app/components/Section.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordDefinitionPreviewList } from "@/app/components/WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.jsx";
import configuration from "@dictionary/application/configuration";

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
              <WordDefinitionPreview
                antonymLinkDisabled={!antonyms}
                synonymLinkDisabled={antonyms}
                word={word}
              />
            </li>
          ))}
        </WordDefinitionPreviewList>
      </Section>
    </div>
  </div>
);
