"use client";

import { IoMdMegaphone } from "react-icons/io";
import styles from "./Pronunciation.module.scss";
import { useSettings } from "@/app/hooks";

interface IProps {
  pronunciation: string;
  word: string;
}

export const Pronunciation = ({ word, pronunciation }: IProps): JSX.Element => {
  const { subscribed } = useSettings();

  return (
    <div className={styles.container}>
      {pronunciation}
      {true && (
        <button
          className={styles.button}
          onClick={() => {
            window.speechSynthesis.speak(
              new SpeechSynthesisUtterance(
                `<?xml version="1.0"?>
                <speak version="1.0">
                  <voice>
                    <phoneme alphabet="ipa" ph="${pronunciation}">
                      ${word}
                    </phoneme>
                  </voice>
                </speak>
                `
              )
            );
          }}
        >
          <IoMdMegaphone />
        </button>
      )}
    </div>
  );
};
