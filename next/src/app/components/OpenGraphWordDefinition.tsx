import { CSSProperties } from "react";
import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";
import configuration from "@dictionary/application/configuration";

const logoSize = 70;
const primaryColor = "rgb(76, 126, 128)";
const subContainerStyle: CSSProperties = {
  padding: "1.5rem 2rem",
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
      display: "flex",
      flexDirection: "column",
      fontSize: "24px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        ...subContainerStyle,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: primaryColor,
        color: "white",
        display: "flex",
        gap: "0.7rem",
        padding: "1rem",
      }}
    >
      <img
        height={logoSize}
        src="https://englia.app/icon.png"
        width={logoSize}
      />
      <div
        style={{ display: "flex", fontFamily: "monospace", fontSize: "1.3em" }}
      >
        {configuration.name}
      </div>
    </div>
    <div
      style={{
        ...subContainerStyle,
        backgroundColor: "white",
        color: "black",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        gap: "0.7rem",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <h1 style={{ fontSize: "2.2em", margin: 0 }}>{word}</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", fontWeight: "bold" }}>
          <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
        </div>
        <div style={{ fontSize: "1.2em" }}>{description}</div>
      </div>
    </div>
  </div>
);
