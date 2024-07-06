import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";
import configuration from "@dictionary/application/configuration";

const logoSize = 50;

interface Props {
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
      fontSize: "24px",
      gap: "1.5rem",
      height: "100%",
      justifyContent: "center",
      padding: "1.5rem 2rem",
      width: "100%",
    }}
  >
    <div style={{ alignItems: "center", display: "flex", gap: "0.7rem" }}>
      <img
        height={logoSize}
        src="https://englia.app/icon.png"
        width={logoSize}
      />
      <div style={{ fontFamily: "monospace" }}>{configuration.name}</div>
    </div>
    <h1 style={{ fontSize: "2em", margin: 0 }}>{word}</h1>
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", fontWeight: "bold" }}>
        <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
      </div>
      <div style={{ fontSize: "1.2em" }}>{description}</div>
    </div>
  </div>
);
