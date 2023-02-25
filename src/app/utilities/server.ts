// TODO Use a list of popular words.
export const generateWordStaticParams = (): Array<{ word: string }> =>
  ["apple", "banana", "cabbage", "come", "go", "read"].map((word) => ({
    word,
  }));
