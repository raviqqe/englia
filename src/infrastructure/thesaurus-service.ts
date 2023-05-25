import { type Synonym } from "@/domain.js";

export interface ThesaurusService {
  list: (word: string) => AsyncIterable<Synonym>;
}
