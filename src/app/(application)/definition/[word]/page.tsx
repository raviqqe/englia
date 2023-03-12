import { type Metadata } from "next";
import {
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
} from "@/app/utilities";
import { wordSearcher } from "@/main/server";

export const dynamic = "force-static";

export interface IProps {
  params: {
    word: string;
  };
}

export const generateMetadata = async ({
  params: { word },
}: IProps): Promise<Metadata> => {
  word = decodeWordSlug(word, "");

  return {
    description: generateWordDefinitionDescription(
      word,
      await wordSearcher.search(word)
    ),
    title: createTitle([
      `${word} - Definition, Grammar, Pronunciation, and Examples`,
    ]),
  };
};

export default (): null => null;
