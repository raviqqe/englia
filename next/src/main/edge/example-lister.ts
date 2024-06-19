import { ExampleLister } from "@dictionary/application/application";
import { canonicalFormFinder } from "./canonical-form-finder.js";
import { exampleGenerationService } from "./example-generation-service.js";
import { wordVariantLister } from "./word-variant-lister.js";

export const exampleLister = new ExampleLister(
  exampleGenerationService,
  wordVariantLister,
  canonicalFormFinder,
);
