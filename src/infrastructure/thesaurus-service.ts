import { type Synonym } from "@/domain";

export interface ThesaurusService {
  list: (word: string) => AsyncIterable<Synonym>;
}
