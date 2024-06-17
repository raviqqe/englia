import { WordDefinitionContainer } from "./WordDefinitionContainer.jsx";
import styles from "./loading.module.css";
import { Loading } from "@/app/components/Loading.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import systemStyles from "@/app/system.module.css";
import configuration from "@/configuration.json";
import { wordDefinitionFinder } from "@/main/home-edge/word-definition-finder.js";

export const runtime = "nodejs";

export default async (): Promise<JSX.Element> => {
  const definition = await wordDefinitionFinder.find(configuration.loaderWord);

  return definition ? (
    <WordDefinitionContainer
      className={systemStyles.loading}
      word={configuration.loaderWord}
    >
      <WordDefinition actionable definition={definition} />
    </WordDefinitionContainer>
  ) : (
    <div className={styles.container}>
      <Loading />
    </div>
  );
};
