import { redirect } from "next/navigation.js";
import { WordInput } from "@/app/components/client.js";
import { Button, Field, Form, Label, TextInput } from "@/app/components.js";
import { normalizeText } from "@/domain.js";

const getString = (value: FormDataEntryValue | undefined): string =>
  typeof value === "string" ? value : "";

export const ExampleForm = (): JSX.Element => (
  <Form
    // eslint-disable-next-line @typescript-eslint/require-await
    action={async (formData: FormData) => {
      "use server";

      const data = Object.fromEntries(formData);

      redirect(`/example/${normalizeText(getString(data.word))}`);
    }}
    buttons={<Button type="submit">View</Button>}
  >
    <Field
      description="A word or phrase to use in examples"
      label={<Label htmlFor="word">Word</Label>}
    >
      <WordInput id="word" />
    </Field>
    <Field
      description="Part of speech of the word as which it is used in examples. (optional)"
      label={<Label htmlFor="part-of-speech">Part Of Speech</Label>}
    >
      <TextInput id="part-of-speech" placeholder="noun, verb..." />
    </Field>
    <Field
      description="Definition of the word in examples. (optional)"
      label={<Label htmlFor="definition">Definition</Label>}
    >
      <TextInput id="definition" />
    </Field>
  </Form>
);
