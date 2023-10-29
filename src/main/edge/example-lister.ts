import { ExampleLister } from "@/application/example-lister.js";
import { exampleGenerationService } from "./example-generation-service.js";
import { wordVariantLister } from "./word-variant-lister.js";
import { canonicalFormFinder } from "./canonical-form-finder.js";

export const exampleLister = new ExampleLister(
  exampleGenerationService,
  wordVariantLister,
  canonicalFormFinder,
);
