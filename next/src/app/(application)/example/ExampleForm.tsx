import { mapValues } from "@raviqqe/loscore";
import { redirect } from "next/navigation.js";
import { DescriptionInput } from "./DescriptionInput.jsx";
import { PartOfSpeechInput } from "./PartOfSpeechInput.jsx";
import { WordInput } from "./WordInput.jsx";
import { ExampleFormProvider } from "./hooks/example.jsx";
import { Button } from "@/app/components/Button.jsx";
import { Field } from "@/app/components/Field.jsx";
import { Form } from "@/app/components/Form.jsx";
import { Label } from "@/app/components/Label.jsx";
import { normalizeText } from "@dictionary/domain";

interface Props {
  className?: string;
}

export const ExampleForm = ({ className }: Props): JSX.Element => (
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

        redirect(`/example/${normalizeText(word)}?${parameters}`);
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
