export interface WordList extends WordListUpdate {
  id: string;
}

export interface WordListInput {
  name: string;
  time: Date;
}

export type WordListUpdate = WordListInput;
