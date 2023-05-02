export interface ThesaurusService {
  generate: (word: string) => AsyncIterable<string>;
}
