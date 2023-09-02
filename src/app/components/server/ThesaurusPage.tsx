import { capitalize } from "lodash-unified";
import { type ReactNode } from "react";
import styles from "./ThesaurusPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Section } from "@/app/components/Section.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordDefinitionPreviewList } from "@/app/components/WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.jsx";
import configuration from "@/configuration.json";

interface Props {
  pluralTitle: string;
  welcomeMessage: ReactNode;
}

export const ThesaurusPage = ({
  pluralTitle: plural,
  welcomeMessage,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>{capitalize(plural)}</Title>
    <div className={styles.content}>
      {welcomeMessage}
      <Section title="Let's look up ${plural.toLowercase()} of...">
        <WordDefinitionPreviewList>
          {configuration.thesaurus.words.map((word) => (
            <li key={word}>
              <WordDefinitionPreview word={word} />
            </li>
          ))}
        </WordDefinitionPreviewList>
      </Section>
    </div>
  </div>
);
