import { Message } from "./Message.js";

interface Props {
  word?: string;
}

export const WordNotFoundMessage = ({ word }: Props): JSX.Element => (
  <Message>
    {word ? <>&quot;{word}&quot;</> : "The given word"} does not exist in our
    dictionary.
  </Message>
);
