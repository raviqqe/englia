import configuration from "@dictionary/application/configuration";
import { WordDefinitionContainer } from "./WordDefinitionContainer.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import systemStyles from "~/app/system.module.scss";
import { wordDefinitionFinder } from "~/main/home-edge/word-definition-finder.js";

export default async (): Promise<JSX.Element | null> => {
  const definition = await wordDefinitionFinder.find(configuration.loaderWord);

  return definition ? (
    <WordDefinitionContainer
      className={systemStyles.loading}
      word={configuration.loaderWord}
    >
      <WordDefinition actionable definition={definition} />
    </WordDefinitionContainer>
  ) : null;
};
