"use client";

import { useParams } from "next/navigation.js";
import { useExampleForm } from "./hooks/example.jsx";
import { WordInput as Component } from "@/app/components/client.js";

interface Props {
  id: string;
}

export const WordInput = (props: Props): JSX.Element => {
  const { word } = useParams();
  const { setWord } = useExampleForm();

  return <Component {...props} defaultValue={word} onChange={setWord} />;
};
