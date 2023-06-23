import { Card } from "./Card.jsx";
import configuration from "@/configuration.json";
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
    title={`Welcome to ${configuration.name} ${title}! ${emoji}`}
  >
    <p className={styles.description}>{children}</p>
  </Card>
);
