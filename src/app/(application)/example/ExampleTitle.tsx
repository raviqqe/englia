"use client";

import { useParams } from "next/navigation.js";
import { AiBadge, Title } from "@/app/components.js";
import { decodeParameters } from "@/app/utility.js";

export const ExampleTitle = (): JSX.Element => {
  const { word } = decodeParameters(useParams());

  return (
    <Title badge={<AiBadge />}>Examples{word ? ` of "${word}"` : ""}</Title>
  );
};
