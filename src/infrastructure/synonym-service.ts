import { type Synonym } from "@/domain.js";

export interface SynonymService {
  list: (word: string) => AsyncIterable<Synonym>;
}
