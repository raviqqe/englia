import { type Metadata } from "next";
import { ExampleList } from "./ExampleList.jsx";
import { createTitle } from "@/app/utilities.js";
import { normalizeText } from "@/domain.js";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = ({ params: { word } }: Props): Metadata => ({
  title: createTitle(`Examples of "${word}"`),
});

export default ({ params: { word } }: Props): JSX.Element => (
  <ExampleList word={normalizeText(word)} />
);
