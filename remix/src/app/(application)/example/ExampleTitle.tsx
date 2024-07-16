"use client";

import { useParams } from "next/navigation.js";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";
import { decodeParameters } from "@/app/utility.js";

export const ExampleTitle = (): JSX.Element => {
  const { word } = decodeParameters(useParams());

  return (
    <Title badge={<AiBadge />}>Examples{word ? ` of "${word}"` : ""}</Title>
  );
};
