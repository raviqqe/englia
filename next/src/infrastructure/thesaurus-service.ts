import { type ThesaurusWord } from "@/domain.js";

export interface ThesaurusService {
  list: (word: string) => AsyncIterable<ThesaurusWord>;
}
