import { wordListLister } from "./word-list-lister.js";
import { wordListRepository } from "./word-list-repository.js";
import { FlashcardWordListLister } from "@dictionary/application/application";

export const flashcardWordListLister = new FlashcardWordListLister(
  wordListLister,
  wordListRepository,
);
