

import { useParams } from "next/navigation.js";
import { AiBadge } from "~/app/components/AiBadge.js";
import { Title } from "~/app/components/Title.js";
import { decodeParameters } from "~/app/utility.js";

export const ExampleTitle = (): JSX.Element => {
  const { word } = decodeParameters(useParams());

  return (
    <Title badge={<AiBadge />}>Examples{word ? ` of "${word}"` : ""}</Title>
  );
};
