import { type ReactNode } from "react";
import { Card } from "./Card.jsx";
import configuration from "@/configuration.json";

interface Props {
  className?: string;
  title: string;
  children: ReactNode;
}

export const WelcomeMessage = ({
  className,
  title,
  children,
}: Props): JSX.Element => (
  <Card
    className={className}
    title={`Welcome to ${configuration.name} ${title}!`}
  >
    {children}
  </Card>
);
