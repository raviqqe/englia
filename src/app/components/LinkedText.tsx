import { WordLink } from "./WordLink";
import { tokenize } from "@/domain";

interface Props {
  word?: string;
  children: string;
}

export const LinkedText = ({ word, children }: Props): JSX.Element => (
  <>
    {tokenize(children).map(({ value, isWord }, index) =>
      isWord ? (
        <WordLink highlighted={word === value} key={index}>
          {value}
        </WordLink>
      ) : (
        value
      )
    )}
  </>
);
