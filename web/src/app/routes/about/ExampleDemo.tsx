import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { AiBadge } from "~/app/components/AiBadge.js";
import { AiExampleList } from "~/app/components/AiExampleList.js";
import { DefinitionComplement } from "~/app/components/WordDefinition/DefinitionComplement.js";
import styles from "./ExampleDemo.module.css";

export const ExampleDemo = (): JSX.Element => (
  <DefinitionComplement
    badge={<AiBadge />}
    className={styles.root}
    title={`Examples of "${configuration.about.example.word}"`}
  >
    <AiExampleList
      linkDisabled
      list={configuration.about.example.examples.join("\n")}
      words={[configuration.about.example.word]}
    />
  </DefinitionComplement>
);
