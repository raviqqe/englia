"use client";

import { useParams } from "next/navigation.js";
import { decodeParameters } from "@/app/utility.js";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";

export const ExampleTitle = (): JSX.Element => {
  const { word } = decodeParameters(useParams());

  return (
    <Title badge={<AiBadge />}>Examples{word ? ` of "${word}"` : ""}</Title>
  );
};
