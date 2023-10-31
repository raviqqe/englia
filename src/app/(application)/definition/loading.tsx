import styles from "./loading.module.scss";
import { Loading } from "@/app/components/Loading.jsx";
import { LoadingFilter } from "@/app/components/LoadingFilter.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import { wordDefinitionFinder } from "@/main/home-edge/word-definition-finder.js";
import { WordDefinitionContainer } from "./WordDefinitionContainer.jsx";

const word = "loader";

export default async (): Promise<JSX.Element> => {
  const definition = await wordDefinitionFinder.find(word);

  return (
    <div className={styles.container}>
      {definition ? (
        <LoadingFilter>
          <WordDefinitionContainer word={word}>
            <WordDefinition actionable={false} definition={definition} />
          </WordDefinitionContainer>
        </LoadingFilter>
      ) : (
        <Loading />
      )}
    </div>
  );
};
