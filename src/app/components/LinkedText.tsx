import { TextLink } from "./TextLink";
import { tokenize } from "@/domain";

interface IProps {
  children: string;
}

export const LinkedText = ({ children }: IProps): JSX.Element => (
  <>
    {tokenize(children).map(({ value, isWord }, index) =>
      isWord ? <TextLink key={index}>{value}</TextLink> : value
    )}
  </>
);
