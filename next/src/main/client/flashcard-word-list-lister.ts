import { FlashcardWordListLister } from "@dictionary/application/application";
import { wordListLister } from "./word-list-lister.js";
import { wordListRepository } from "./word-list-repository.js";

export const flashcardWordListLister = new FlashcardWordListLister(
  wordListLister,
  wordListRepository,
);
