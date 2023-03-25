import { WordLink } from "./WordLink";
import { tokenize } from "@/domain";

interface Props {
  children: string;
}

export const LinkedText = ({ children }: Props): JSX.Element => (
  <>
    {tokenize(children).map(({ value, isWord }, index) =>
      isWord ? <WordLink key={index}>{value}</WordLink> : value
    )}
  </>
);
