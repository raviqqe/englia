import { Card } from "./Card.jsx";
import configuration from "@/configuration.json";

interface Props {
  className?: string;
  title: string;
  description: string;
}

export const WelcomeMessage = ({
  className,
  title,
  description,
}: Props): JSX.Element => {
  return (
    <Card
      className={className}
      title={`Welcome to ${configuration.name} ${title}`}
    >
      {description}
    </Card>
  );
};
