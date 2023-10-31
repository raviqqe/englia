import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { decodeParameters } from "@/app/utility.js";

interface Props {
  params: {
    word: string;
  };
}

export const NotFound = ({ params }: Props): JSX.Element => {
  return <WordNotFoundMessage word={decodeParameters(params).word ?? ""} />;
};
