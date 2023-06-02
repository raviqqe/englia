"use client";

import { AiBadge, Title } from "@/app/components.js";
import { decodeParameters } from "@/app/utility.js";
import { useParams } from "next/navigation.js";

export const ExampleTitle = () => {
  const { word } = decodeParameters(useParams());

  return (
    <Title badge={<AiBadge />}>Examples{word ? `of "${word}"` : ""}</Title>
  );
};
