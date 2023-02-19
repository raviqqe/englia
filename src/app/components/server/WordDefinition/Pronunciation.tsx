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
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(word))
      }
    >
      <IoMdMegaphone />
    </button>
  </div>
);
