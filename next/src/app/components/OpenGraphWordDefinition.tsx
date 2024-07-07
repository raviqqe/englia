import configuration from "@dictionary/application/configuration";
import { type CSSProperties } from "react";
import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";

const logoSize = 70;
const primaryColor = "rgb(76, 126, 128)";
const subContainerStyle: CSSProperties = {
  padding: "2rem 3rem",
};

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
      background: `linear-gradient(0deg, white 50%, ${primaryColor} 50%)`,
      display: "flex",
      flexDirection: "column",
      fontSize: 32,
      height: "100%",
      justifyContent: "center",
      width: "100%",
    }}
  >
    <div
      style={{
        ...subContainerStyle,
        alignItems: "center",
        backgroundColor: primaryColor,
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
        <img
          alt="Logo"
          height={logoSize}
          src="https://englia.app/icon.png"
          width={logoSize}
        />
        <div
          style={{
            display: "flex",
            fontFamily: "monospace",
            fontSize: "1.3em",
          }}
        >
          {configuration.name}
        </div>
      </div>
      <div style={{ color: "#ddd", display: "flex", fontSize: "0.6em" }}>
        Definitions, Synonyms, Antonyms, and Examples
      </div>
    </div>
    <div
      style={{
        ...subContainerStyle,
        backgroundColor: "white",
        color: "#333",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        gap: "0.8rem",
        justifyContent: "center",
      }}
    >
      <h1 style={{ fontSize: "1.6em", margin: 0 }}>{word}</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", fontWeight: "bold" }}>
          <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
        </div>
        <div style={{ fontSize: "1.2em" }}>{description}</div>
      </div>
    </div>
  </div>
);
