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
      {subscribed && (
        <button
          className={styles.button}
          onClick={() =>
            // TODO Pronounce an IPA phoneme but not a word.
            window.speechSynthesis.speak(new SpeechSynthesisUtterance(word))
          }
        >
          <IoMdMegaphone />
        </button>
      )}
    </div>
  );
};
