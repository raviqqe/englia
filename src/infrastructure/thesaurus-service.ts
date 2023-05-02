export interface ThesaurusService {
  generate: (word: string) => Promise<string[]>;
}
