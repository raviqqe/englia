"use client";

import styles from "./Pronunciation.module.scss";
import { IoMdMegaphone } from "react-icons/io";

interface IProps {
  pronunciation: string;
  word: string;
}

export const Pronunciation = ({ word, pronunciation }: IProps): JSX.Element => (
  <div className={styles.container}>
    {pronunciation}
    <button
      className={styles.button}
      onClick={() =>
        // TODO Pronounce an IPA phoneme but not the word.
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(word))
      }
    >
      <IoMdMegaphone />
    </button>
  </div>
);
