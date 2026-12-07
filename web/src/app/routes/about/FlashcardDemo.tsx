import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { Flashcard } from "~/app/components/Flashcard.js";

export const FlashcardDemo = (): JSX.Element => (
  <Flashcard {...configuration.about.flashcard} prefetch="intent" />
);
