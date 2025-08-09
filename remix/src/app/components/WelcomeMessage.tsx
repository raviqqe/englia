import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { Card } from "./Card.js";
import styles from "./WelcomeMessage.module.css";

interface Props {
  children: string;
  className?: string;
  emoji: string;
  title: string;
}

export const WelcomeMessage = ({
  children,
  className,
  emoji,
  title,
}: Props): JSX.Element => (
  <Card
    className={className}
    highlighted
    title={`Welcome to ${configuration.name} ${title}! ${emoji}`}
  >
    <p className={styles.description}>{children}</p>
  </Card>
);
