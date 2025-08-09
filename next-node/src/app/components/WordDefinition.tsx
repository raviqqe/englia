import configuration from "@dictionary/application/configuration";
import { interleave } from "@raviqqe/loscore";
import type { CSSProperties, JSX, ReactNode } from "react";

const logoSize = 70;
const primaryColor = "rgb(76, 126, 128)";
const subContainerStyle: CSSProperties = {
  padding: "2.5rem 3.5rem",
};

const Block = ({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}): JSX.Element => <div style={{ display: "flex", ...style }}>{children}</div>;

interface Props {
  description: string;
  partsOfSpeech: string[];
  word: string;
}

export const OpenGraphWordDefinition = ({
  description,
  partsOfSpeech,
  word,
}: Props): JSX.Element => (
  <Block
    style={{
      background: `linear-gradient(0deg, white 50%, ${primaryColor} 50%)`,
      flexDirection: "column",
      fontSize: 36,
      height: "100%",
      justifyContent: "center",
      width: "100%",
    }}
  >
    <Block
      style={{
        ...subContainerStyle,
        alignItems: "flex-end",
        backgroundColor: primaryColor,
        color: "white",
        justifyContent: "space-between",
      }}
    >
      <Block style={{ alignItems: "center", gap: "0.7rem" }}>
        {/* biome-ignore lint/performance/noImgElement: Component for the open graph */}
        <img
          alt="Logo"
          height={logoSize}
          src="https://englia.app/icon.png"
          width={logoSize}
        />
        <Block
          style={{
            fontFamily: "monospace",
            fontSize: "1.3em",
          }}
        >
          {configuration.name}
        </Block>
      </Block>
      <Block
        style={{
          color: "#ddd",
          flexDirection: "column",
          fontSize: "0.7em",
          gap: "0.5em",
        }}
      >
        <Block>The AI-powered English Dictionary</Block>
        <Block style={{ fontSize: "0.85em" }}>
          Definitions, Synonyms, Antonyms, and Examples
        </Block>
      </Block>
    </Block>
    <Block
      style={{
        ...subContainerStyle,
        backgroundColor: "white",
        color: "#333",
        flexDirection: "column",
        fontFamily: "sans-serif",
        gap: "0.8rem",
        justifyContent: "center",
      }}
    >
      <h1 style={{ fontSize: "1.6em", margin: 0 }}>{word}</h1>
      <Block style={{ flexDirection: "column", gap: "1rem" }}>
        <Block style={{ fontWeight: "bold" }}>
          {[
            ...interleave(partsOfSpeech, (index) => (
              <span
                key={index}
                style={{
                  color: "darkgray",
                  margin: "0 0.3em",
                }}
              >
                /
              </span>
            )),
          ]}
        </Block>
        <Block style={{ fontSize: "1.2em" }}>{description}</Block>
      </Block>
    </Block>
  </Block>
);
