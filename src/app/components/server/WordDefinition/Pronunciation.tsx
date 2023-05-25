"use client";

import { IoMdMegaphone } from "react-icons/io/index.esm.js";
import { CircleButton } from "../../CircleButton.jsx";
import styles from "./Pronunciation.module.scss";
import { isSsmlAvailable } from "@/app/utilities.js";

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
  pronunciation: string;
  word: string;
  actionable?: boolean;
}

export const Pronunciation = ({
  word,
  pronunciation,
  actionable,
}: Props): JSX.Element => (
  <div className={styles.container}>
    {pronunciation}
    {actionable && (
      <CircleButton
        label="Pronunciation"
        onClick={() =>
          window.speechSynthesis.speak(
            new SpeechSynthesisUtterance(
              isSsmlAvailable() ? buildSsml(word, pronunciation) : word
            )
          )
        }
      >
        <IoMdMegaphone />
      </CircleButton>
    )}
  </div>
);
