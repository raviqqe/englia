import { capitalize } from "lodash-es";
import { type ReactNode } from "react";
import styles from "./TopPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.js";
import { Section } from "@/app/components/Section.js";
import { Title } from "@/app/components/Title.js";
import { WordDefinitionPreviewList } from "@/app/components/WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.js";
import configuration from "@/configuration.json";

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
