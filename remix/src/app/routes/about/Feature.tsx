import "@fontsource-variable/montserrat";
import classNames from "classnames/bind.js";
import type { JSX, ReactNode } from "react";
import { ColorText } from "./ColorText.js";
import styles from "./Feature.module.scss";
import { Reveal } from "./Reveal.js";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  color: "blue" | "green" | "red";
  label: string;
  visual: ReactNode;
  visualPosition?: "left" | "right";
}

export const Feature = ({
  children,
  color,
  label,
  visual,
  visualPosition = "right",
}: Props): JSX.Element => (
  <section
    className={classes("root", color, { left: visualPosition === "left" })}
  >
    <div className={styles.content}>
      <p className={styles.label}>
        <ColorText color={color}>{label}</ColorText>
      </p>
      {children}
    </div>
    <Reveal className={styles.visual}>{visual}</Reveal>
  </section>
);
