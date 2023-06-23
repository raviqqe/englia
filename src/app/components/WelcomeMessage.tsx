import { Card } from "./Card.jsx";
import configuration from "@/configuration.json";

interface Props {
  className?: string;
  title: string;
  description: string;
}

export const WelcomeMessage = async ({
  className,
  title,
  description,
}: Props): Promise<JSX.Element> => {
  return (
    <Card
      className={className}
      title={`Welcome to ${configuration.name} ${title}`}
    >
      {description}
    </Card>
  );
};
