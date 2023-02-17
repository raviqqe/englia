"use client";

import css from "noop-tag";
import classNames from "classnames";
import { sampleSize } from "lodash";
import { useState } from "react";
import { useRafLoop } from "react-use";
import allWords from "../../../data/fuse/words.json";
import styles from "./WordFountain.module.scss";
import { Caveat } from "@next/font/google";

const interval = 2000;
const probability = 0.8;
const font = Caveat({ subsets: ["latin"] });

const shift = (x: number): number => (100 * x) % 1;

const getWordStyle = (
  className: string,
  moveName: string,
  emergeName: string,
  random: number
): string => css`
  .${className} {
    animation: ${moveName} 30s ease-out forwards,
      ${emergeName} 1s ease-out forwards;
  }

  @keyframes ${moveName} {
    from {
      transform: translate(-20vw, 0) rotate(${360 * random}deg);
    }

    to {
      transform: translate(${100 * random}vw, ${100 * shift(random)}vh)
        rotate(${360 * shift(random)}deg);
    }
  }

  @keyframes ${emergeName} {
    from {
      opacity: 0;
    }

    to {
      opacity: ${0.8 * shift(shift(random)) + 0.2};
    }
  }
`;

export const WordFountain = (): JSX.Element => {
  const [time, setTime] = useState(0);
  const [words, setWords] = useState<{ word: string; random: number }[]>([]);

  useRafLoop((elapsedTime) => {
    if (elapsedTime - time < interval) {
      return;
    }

    setTime(elapsedTime);

    if (Math.random() > probability) {
      return;
    }

    setWords([
      ...words,
      ...sampleSize(allWords).map((word) => ({
        word,
        random: Math.random(),
      })),
    ]);
  });

  return (
    <div className={classNames(styles.container, font.className)}>
      {words.map(({ word, random }) => {
        const className = "word-" + word;

        return (
          <div className={classNames(styles.word, className)} key={word}>
            {word}
            <style>
              {getWordStyle(
                className,
                className + "-move",
                className + "-emerge",
                random
              )}
            </style>
          </div>
        );
      })}
    </div>
  );
};
