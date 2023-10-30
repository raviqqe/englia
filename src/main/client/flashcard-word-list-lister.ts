import { FlashcardWordListLister } from "@/application/flashcard-word-list-lister.js";
import { wordListLister } from "./word-list-lister.js";
import { wordListRepository } from "./word-list-repository.js";

export const flashcardWordListLister = new FlashcardWordListLister(
  wordListLister,
  wordListRepository,
);
