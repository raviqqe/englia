"use client";

import { IoMdMegaphone } from "react-icons/io";
import { CircleButton } from "../../CircleButton";
import styles from "./Pronunciation.module.scss";
import { useSettings } from "@/app/hooks";
import { isSsmlAvailable } from "@/app/utilities";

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

interface IProps {
  pronunciation: string;
  word: string;
}

export const Pronunciation = ({ word, pronunciation }: IProps): JSX.Element => {
  const { subscribed } = useSettings();

  return (
    <div className={styles.container}>
      {pronunciation}
      {subscribed && (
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
};
