export interface ISavedWord {
  word: string;
  time: Date;
}

// Words and times need to be sorted by dates in an descending order.
export const groupSavedWords = (
  words: ISavedWord[],
  times: Date[]
): ISavedWord[][] => {
  const groups = [];

  for (const time of times) {
    let index = words.findIndex((word) => word.time < time);
    index = index >= 0 ? index : words.length;

    groups.push(words.slice(0, index));
    words = words.slice(index);
  }

  groups.push(words);

  return groups;
};
