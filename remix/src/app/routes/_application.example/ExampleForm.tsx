import type { JSX } from "react";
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

// biome-ignore-start lint/correctness/useUniqueElementIds: IDs used as query parameters.
export const ExampleForm = ({ className }: Props): JSX.Element => (
  <ExampleFormProvider>
    <Form buttons={<Button type="submit">View</Button>} className={className}>
      <Field
        description="A word or phrase"
        label={<Label htmlFor="word">Word</Label>}
      >
        <WordInput id="word" />
      </Field>
      <Field
        description="Part of speech of the word as which it is used."
        label={<Label htmlFor="partOfSpeech">Part of speech</Label>}
      >
        <PartOfSpeechInput id="partOfSpeech" />
      </Field>
      <Field
        description="Definition of the word."
        label={<Label htmlFor="description">Definition</Label>}
      >
        <DescriptionInput id="description" />
      </Field>
    </Form>
  </ExampleFormProvider>
);
// biome-ignore-end lint/correctness/useUniqueElementIds: IDs used as query parameters.
