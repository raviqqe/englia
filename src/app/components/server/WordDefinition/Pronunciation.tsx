"use client";

import { IoMdMegaphone } from "react-icons/io";
import styles from "./Pronunciation.module.scss";
import { useSettings } from "@/app/hooks";
import { isChrome, isEdge } from "react-device-detect";

const buildSsml = (word: string, pronunciation: string): string => `
  <?xml version="1.0"?>
  <speak version="1.0">
    <voice>
      <phoneme alphabet="ipa" ph="${pronunciation}">
        ${word}
      </phoneme>
      <phoneme alphabet="ipa" ph="təmeɪˈtoʊ"> tomato </phoneme>
    </voice>
  </speak>
`;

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
        <button
          className={styles.button}
          onClick={() =>
            window.speechSynthesis.speak(
              new SpeechSynthesisUtterance(
                isChrome || isEdge ? buildSsml(word, pronunciation) : word
              )
            )
          }
        >
          <IoMdMegaphone />
        </button>
      )}
    </div>
  );
};
