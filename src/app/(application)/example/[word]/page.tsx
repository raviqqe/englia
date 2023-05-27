import { type Metadata } from "next";
import { createTitle } from "@/app/utilities.js";

export const runtime = "edge";

export const generateMetadata = ({
  params: { word },
}: {
  params: { word: string };
}): Metadata => ({ title: createTitle(`Examples of "${word}"`) });

export default (): null => null;
