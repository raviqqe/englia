import { Message } from "./Message.jsx";

interface Props {
  word?: string;
}

export const WordNotFoundMessage = ({ word }: Props): JSX.Element => (
  <Message>
    {word ? <>The word, &quot;{word}&quot;</> : "The given word"} does not exist
    in our dictionary.
  </Message>
);
