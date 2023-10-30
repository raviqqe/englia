import { wordListLister } from "./word-list-lister.js";
import { wordListRepository } from "./word-list-repository.js";
import { FlashcardWordListLister } from "@/application/flashcard-word-list-lister.js";

export const flashcardWordListLister = new FlashcardWordListLister(
  wordListLister,
  wordListRepository,
);
