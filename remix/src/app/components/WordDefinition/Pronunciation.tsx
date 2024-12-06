import { type JSX } from "react";
import { IoMdMegaphone } from "react-icons/io";
import { CircleButton } from "../CircleButton.js";
import styles from "./Pronunciation.module.css";
import { isSsmlAvailable } from "~/app/utility.js";

const buildSsml = (word: string, pronunciation: string): string =>
  `
    <?xml version="1.0"?>
    <speak version="1.0">
      <voice>
        <phoneme alphabet="ipa" ph="${pronunciation}">
          ${word}
        </phoneme>
      </voice>
    </speak>
  `.trim();

interface Props {
  actionable?: boolean;
  pronunciation: string;
  word: string;
}

export const Pronunciation = ({
  actionable,
  pronunciation,
  word,
}: Props): JSX.Element => (
  <div className={styles.container}>
    {pronunciation}
    {actionable && (
      <CircleButton
        label="Pronunciation"
        onClick={() =>
          window.speechSynthesis.speak(
            new SpeechSynthesisUtterance(
              isSsmlAvailable() ? buildSsml(word, pronunciation) : word,
            ),
          )
        }
      >
        <IoMdMegaphone />
      </CircleButton>
    )}
  </div>
);
