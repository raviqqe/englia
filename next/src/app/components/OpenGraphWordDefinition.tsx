import defaultImage from "next/image.js";
import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";
import { defaultImport } from "default-import";

const Image = defaultImport(defaultImage);
const logoSize = 1000;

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
      height: "100%",
      justifyContent: "center",
      padding: "1.5rem 2rem",
      width: "100%",
    }}
  >
    <Image alt="Logo" height={logoSize} src="/icon.png" width={logoSize} />
    <h1 style={{ margin: 0 }}>{word}</h1>
    <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
      <div style={{ display: "flex", fontWeight: "bold" }}>
        <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
      </div>
      {description}
    </div>
  </div>
);
