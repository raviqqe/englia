export interface IWordListInput {
  name: string;
}

export interface IWordList extends IWordListInput {
  id: string;
}

export interface IWordListUpdate extends IWordListInput {}
