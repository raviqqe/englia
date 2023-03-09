export interface IWordListInput {
  name: string;
}

export interface IWordList extends IWordListInput {
  id: string;
  time: Date;
}

export interface IWordListUpdate extends IWordListInput {}
