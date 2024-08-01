import { useParams } from "@remix-run/react";
import { AiBadge } from "~/app/components/AiBadge.js";
import { Title } from "~/app/components/Title.js";

export const ExampleTitle = (): JSX.Element => {
  const { word } = useParams();

  return (
    <Title badge={<AiBadge />}>Examples{word ? ` of "${word}"` : ""}</Title>
  );
};
