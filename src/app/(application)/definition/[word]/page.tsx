import { type Metadata } from "next";
import {
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
} from "@/app/utilities";
import { initializeServerApplication } from "@/entries/server";

export interface IProps {
  params: {
    word: string;
  };
}

export const generateMetadata = async ({
  params: { word },
}: IProps): Promise<Metadata> => {
  word = decodeWordSlug(word, "");
  const { wordSearcher } = await initializeServerApplication();

  return {
    description: generateWordDefinitionDescription(
      word,
      await wordSearcher.search(word)
    ),
    title: createTitle([word, "Definitions"]),
  };
};

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

export default (): null => null;
