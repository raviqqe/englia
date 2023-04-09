import { WordLink } from "./WordLink";
import { tokenize } from "@/domain";

interface Props {
  words?: string[];
  children: string;
}

export const LinkedText = ({ words, children }: Props): JSX.Element => (
  <>
    {tokenize(children).map(({ value, isWord }, index) =>
      isWord ? (
        <WordLink highlighted={words?.includes(value)} key={index}>
          {value}
        </WordLink>
      ) : (
        value
      )
    )}
  </>
);
