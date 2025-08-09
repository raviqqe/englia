import { type ThesaurusWord } from "@dictionary/domain";

export interface ThesaurusService {
  list: (word: string) => AsyncIterable<ThesaurusWord>;
}
