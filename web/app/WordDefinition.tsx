import { MeaningDefinition } from "@/components/MeaningDefinition";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import { EmptyResult } from "@/components/EmptyResult";

interface IProps {
  word: string;
}

export default async ({ word }: IProps) => {
  const definition = await new FreeDictionaryWordSearcher().search(word);

  return definition ? (
    <div>
      <h1>{word}</h1>
      <ul>
        {definition.meanings.map(({ partOfSpeech, definitions }) => (
          <li key={partOfSpeech}>
            <h2>{partOfSpeech}</h2>
            <ol>
              {definitions.map((definition) => (
                <MeaningDefinition key={definition.description}>
                  {definition.description}
                </MeaningDefinition>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </div>
  ) : (
    <EmptyResult />
  );
};
