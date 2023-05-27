import { mapValues, omit } from "lodash-unified";
import { redirect } from "next/navigation.js";
import { PartOfSpeechInput } from "./PartOfSpeechInput.jsx";
import { WordInput } from "./WordInput.jsx";
import { ExampleFormProvider } from "./hooks/example.jsx";
import { Button, Field, Form, Label, TextInput } from "@/app/components.js";
import { normalizeText } from "@/domain.js";

const getString = (value: FormDataEntryValue | undefined): string =>
  typeof value === "string" ? value : "";

export const ExampleForm = (): JSX.Element => (
  <ExampleFormProvider>
    <Form
      // eslint-disable-next-line @typescript-eslint/require-await
      action={async (formData: FormData) => {
        "use server";

        const data = Object.fromEntries(formData);
        const parameters = new URLSearchParams(
          mapValues(omit(data, "word"), getString)
        ).toString();

        redirect(
          `/example/${normalizeText(getString(data.word))}?${parameters}`
        );
      }}
      buttons={<Button type="submit">View</Button>}
    >
      <Field
        description="A word or phrase"
        label={<Label htmlFor="word">Word</Label>}
      >
        <WordInput id="word" />
      </Field>
      <Field
        description="Part of speech of the word as which it is used. (optional)"
        label={<Label htmlFor="partOfSpeech">Part of speech</Label>}
      >
        <PartOfSpeechInput id="partOfSpeech" />
      </Field>
      <Field
        description="Definition of the word. (optional)"
        label={<Label htmlFor="definition">Definition</Label>}
      >
        <TextInput id="definition" />
      </Field>
    </Form>
  </ExampleFormProvider>
);
