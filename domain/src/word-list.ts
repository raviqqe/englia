export interface WordListInput {
  name: string;
  time: Date;
}

export type WordListUpdate = WordListInput;

export interface WordList extends WordListUpdate {
  id: string;
}
