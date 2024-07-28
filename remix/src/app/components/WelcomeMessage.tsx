import * as configuration from "@dictionary/application/configuration";
import { Card } from "./Card.js";
import styles from "./WelcomeMessage.module.scss";

interface Props {
  className?: string;
  title: string;
  emoji: string;
  children: string;
}

export const WelcomeMessage = ({
  className,
  title,
  emoji,
  children,
}: Props): JSX.Element => (
  <Card
    className={className}
    highlighted
    title={`Welcome to ${configuration.name} ${title}! ${emoji}`}
  >
    <p className={styles.description}>{children}</p>
  </Card>
);
