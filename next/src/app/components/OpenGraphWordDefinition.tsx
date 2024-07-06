import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";

interface Props {
  className?: string;
  word: string;
  partsOfSpeech: string[];
  description: string;
}

export const OpenGraphWordDefinition = ({
  word,
  partsOfSpeech,
  description,
}: Props): JSX.Element => (
  <div style={{ display: "flex" }}>
    <h1>{word}</h1>
    <div style={{ display: "flex" }}>
      <div style={{ display: "flex" }}>
        <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
      </div>
      {description}
    </div>
  </div>
);
