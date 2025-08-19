import { useId, type JSX } from "react";
import { Button } from "~/app/components/Button.js";
import { Field } from "~/app/components/Field.js";
import { Form } from "~/app/components/Form.js";
import { Label } from "~/app/components/Label.js";
import { DescriptionInput } from "./DescriptionInput.js";
import { ExampleFormProvider } from "./hooks/example.js";
import { PartOfSpeechInput } from "./PartOfSpeechInput.js";
import { WordInput } from "./WordInput.js";

interface Props {
  className?: string;
}

export const ExampleForm = ({ className }: Props): JSX.Element => {
  const wordId = useId();
  const partOfSpeechId = useId();
  const descriptionId = useId();

  return (
    <ExampleFormProvider>
      <Form buttons={<Button type="submit">View</Button>} className={className}>
        <Field
          description="A word or phrase"
          label={<Label htmlFor={wordId}>Word</Label>}
        >
          <WordInput id={wordId} />
        </Field>
        <Field
          description="Part of speech of the word as which it is used."
          label={<Label htmlFor={partOfSpeechId}>Part of speech</Label>}
        >
          <PartOfSpeechInput id={partOfSpeechId} />
        </Field>
        <Field
          description="Definition of the word."
          label={<Label htmlFor={descriptionId}>Definition</Label>}
        >
          <DescriptionInput id={descriptionId} />
        </Field>
      </Form>
    </ExampleFormProvider>
  );
};
