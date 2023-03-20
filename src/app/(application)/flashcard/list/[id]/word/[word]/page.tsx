import { Flashcard } from "@/app/components";

interface Props {
  params: { word: string };
}

export default ({ params: { word } }: Props): JSX.Element => (
  <Flashcard word={word} {...definition} />
);
