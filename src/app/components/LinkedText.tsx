import { WordLink } from "./WordLink";
import { tokenize } from "@/domain";

interface IProps {
  children: string;
}

export const LinkedText = ({ children }: IProps): JSX.Element => (
  <>
    {tokenize(children).map(({ value, isWord }, index) =>
      isWord ? <WordLink key={index}>{value}</WordLink> : value
    )}
  </>
);
