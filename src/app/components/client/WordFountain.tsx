"use client";

import classNames from "classnames";
import { Caveat } from "next/font/google";
import css from "noop-tag";
import { useState } from "react";
import { useRafLoop } from "react-use";
import styles from "./WordFountain.module.scss";
import { useLetterId } from "@/app/hooks";
import { internalApiClient } from "@/entries/client/internal-api-client";

const interval = 2000;
const probability = 0.8;
const font = Caveat({ subsets: ["latin"] });

const shift = (x: number): number => (100 * x) % 1;

const getWordStyle = (className: string, seed: number): string => {
  const moveName = className + "-move";
  const emergeName = className + "-emerge";

  const random = () => {
    seed = shift(seed);
    return seed;
  };

  return css`
    .${className} {
      animation: ${moveName} 30s ease-out forwards,
        ${emergeName} 1s ease-out forwards;
    }

    @keyframes ${moveName} {
      from {
        transform: translate(-20vw, 0) rotate(${360 * random()}deg);
      }

      to {
        transform: translate(${100 * random()}vw, ${100 * random()}vh)
          rotate(${360 * random()}deg);
      }
    }

    @keyframes ${emergeName} {
      from {
        opacity: 0;
      }

      to {
        opacity: ${0.8 * random() + 0.2};
      }
    }
  `;
};

export const WordFountain = (): JSX.Element => {
  const id = useLetterId();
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

    void (async () => {
      setWords([
        ...words,
        {
          random: Math.random(),
          word: await internalApiClient.sampleWord(),
        },
      ]);
    })();
  });

  return (
    <div className={classNames(styles.container, font.className)}>
      {words.map(({ word, random }) => {
        const className = id + "-" + word;

        return (
          <div className={className} key={word}>
            {word}
            <style>{getWordStyle(className, random)}</style>
          </div>
        );
      })}
    </div>
  );
};
