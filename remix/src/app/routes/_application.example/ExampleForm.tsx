import { normalizeText } from "@dictionary/domain";
import { mapValues } from "@raviqqe/loscore";
import { DescriptionInput } from "./DescriptionInput.js";
import { PartOfSpeechInput } from "./PartOfSpeechInput.js";
import { WordInput } from "./WordInput.js";
import { ExampleFormProvider } from "./hooks/example.js";
import { Button } from "~/app/components/Button.js";
import { Field } from "~/app/components/Field.js";
import { Form } from "~/app/components/Form.js";
import { Label } from "~/app/components/Label.js";
import { useNavigate } from "@remix-run/react";

interface Props {
  className?: string;
}

export const ExampleForm = ({ className }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <ExampleFormProvider>
      <Form
        // eslint-disable-next-line @typescript-eslint/require-await
        action={async (formData: FormData) => {
          "use server";

          const { word = "", ...data } = mapValues(
            Object.fromEntries(formData),
            (value) => (typeof value === "string" ? value : ""),
          );
          const parameters = new URLSearchParams(data).toString();

          navigate(`/example/${normalizeText(word)}?${parameters}`);
        }}
        buttons={<Button type="submit">View</Button>}
        className={className}
      >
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
};
