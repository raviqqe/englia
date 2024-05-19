export interface WordListInput {
  name: string;
  time: Date;
}

export interface WordListUpdate extends WordListInput {}

export interface WordList extends WordListUpdate {
  id: string;
}
