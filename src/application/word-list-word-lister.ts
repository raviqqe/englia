import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure.js";

export class WordListWordLister {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly wordListRepository: WordListRepository
  ) {}

  public async *list(id: string): AsyncIterable<string[]> {
    const signedIn = await this.authenticationController.isSignedIn();

    if (!signedIn) {
      throw new Error("User is not signed in");
    }

    for await (const words of this.wordListRepository.listWords(id)) {
      yield words;
    }
  }
}
