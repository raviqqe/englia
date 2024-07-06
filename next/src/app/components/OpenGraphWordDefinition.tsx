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
  <div
    style={{
      backgroundColor: "rgb(76, 126, 128)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      fontFamily: "sans-serif",
      fontSize: "16px",
      gap: "1rem",
      justifyContent: "center",
      padding: "1.5rem 2rem",
    }}
  >
    <h1 style={{ margin: 0 }}>{word}</h1>
    <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
      <div style={{ display: "flex", fontWeight: "bold" }}>
        <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
      </div>
      {description}
    </div>
  </div>
);
