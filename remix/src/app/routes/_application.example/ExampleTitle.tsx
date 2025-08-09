import type { JSX } from "react";
import { useSearchParams } from "react-router";
import { AiBadge } from "~/app/components/AiBadge.js";
import { Title } from "~/app/components/Title.js";

export const ExampleTitle = (): JSX.Element => {
  const [parameters] = useSearchParams();
  const word = parameters.get("word");

  return (
    <Title badge={<AiBadge />}>Examples{word ? ` of "${word}"` : ""}</Title>
  );
};
