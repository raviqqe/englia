export interface IWordListInput {
  name: string;
  time: Date;
}

export interface IWordListUpdate extends IWordListInput {}

export interface IWordList extends IWordListUpdate {
  id: string;
}
