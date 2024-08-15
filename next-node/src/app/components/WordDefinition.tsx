import configuration from "@dictionary/application/configuration";
import { interleave } from "@raviqqe/loscore";
import { type ReactNode, type CSSProperties } from "react";

const logoSize = 70;
const primaryColor = "rgb(76, 126, 128)";
const subContainerStyle: CSSProperties = {
  padding: "2rem 3rem",
};

const Block = ({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}): JSX.Element => <div style={{ display: "flex", ...style }}>{children}</div>;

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
          fontSize: "0.6em",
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
        backgroundColor: "white",
        boxSizing: "border-box",
        color: "#333",
        flexDirection: "column",
        fontFamily: "sans-serif",
        gap: "0.8rem",
        justifyContent: "center",
        maxHeight: "50%",
        overflow: "hidden",
        padding: "3rem 2rem 0",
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
        <Block style={{ fontSize: "1.2em" }}>
          {description + description + description}
        </Block>
      </Block>
    </Block>
  </Block>
);
